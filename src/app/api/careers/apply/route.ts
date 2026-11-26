import { Resend } from "resend";
import { randomUUID } from "node:crypto";

const RECIPIENT = "careers@mhtechfusion.com";
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const PERMITTED_ROLES = new Set(["Firmware Developer", "PCB Designer"]);
const recentSubmissions = new Map<string, number>();
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function cleanText(value: FormDataEntryValue | null, multiline = false) {
  if (typeof value !== "string") return "";
  const withoutControls = multiline
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, "")
    : value.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
  return (multiline
    ? withoutControls.replace(/\r\n?/g, "\n")
    : withoutControls.replace(/\s+/g, " ")
  ).trim();
}

function safeFilename(filename: string, fallback: string) {
  const basename = filename.replace(/^.*[\\/]/, "").replace(/[^a-zA-Z0-9._-]/g, "_");
  return basename ? basename.slice(0, 120) : fallback;
}

function isPdf(file: File) {
  return file.size > 0 && file.size <= MAX_FILE_SIZE;
}

function badRequest(fields: Record<string, string>, status = 400) {
  const first = Object.values(fields)[0];
  return Response.json({ ok: false, error: first, fields }, { status });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.startsWith("multipart/form-data")) {
    return badRequest(
      { form: "Please submit the form using a valid request." },
      415,
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const limit = rateLimit.get(ip);
  if (limit && limit.resetAt > now && limit.count >= 5) {
    return badRequest(
      { form: "We couldn’t submit your application. Please try again." },
      429,
    );
  }
  if (!limit || limit.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
  } else {
    limit.count += 1;
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return badRequest({ form: "The form request could not be read." });
  }

  const role = cleanText(formData.get("role"));
  const fullName = cleanText(formData.get("fullName"));
  const email = cleanText(formData.get("email"));
  const phone = cleanText(formData.get("phone"));
  const workArrangement = cleanText(formData.get("workArrangement"));
  const portfolioUrl = cleanText(formData.get("portfolioUrl"));
  const introduction = cleanText(formData.get("introduction"), true);
  const consent = formData.get("consent") === "on";
  const submissionId = cleanText(formData.get("submissionId"));
  const cvEntry = formData.get("cv");
  const portfolioEntry = formData.get("portfolio");
  const cv = cvEntry instanceof File ? cvEntry : null;
  const portfolio = portfolioEntry instanceof File && portfolioEntry.size > 0 ? portfolioEntry : null;
  const fields: Record<string, string> = {};

  if (!PERMITTED_ROLES.has(role)) fields.role = "Please select a permitted role.";
  if (!fullName) fields.fullName = "Please enter your full name.";
  if (fullName.length > 120) fields.fullName = "Please enter a shorter full name.";
  if (!email) {
    fields.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    fields.email = "Please enter a valid email address.";
  }
  if (phone && !/^[+\d][+\d\s().-]{5,}$/.test(phone)) {
    fields.phone = "Please enter a valid international phone number.";
  }
  if (!["Remote", "Hybrid", "On-site"].includes(workArrangement)) {
    fields.workArrangement = "Please select a preferred work arrangement.";
  }

  if (!cv) {
    fields.cv = "Please upload your CV.";
  } else if (!isPdf(cv) || (cv.type && cv.type !== "application/pdf")) {
    fields.cv = "Please upload a PDF smaller than 10 MB.";
  }

  let validPortfolioUrl = false;
  if (portfolioUrl) {
    try {
      const parsed = new URL(portfolioUrl);
      validPortfolioUrl =
        (parsed.protocol === "http:" || parsed.protocol === "https:") &&
        Boolean(parsed.hostname);
    } catch {
      validPortfolioUrl = false;
    }
    if (!validPortfolioUrl) {
      fields.portfolioUrl = "Please enter a valid HTTP or HTTPS portfolio link.";
    }
  }

  if (portfolio && (!isPdf(portfolio) || (portfolio.type && portfolio.type !== "application/pdf"))) {
    fields.portfolio = "Please upload a PDF smaller than 10 MB.";
  }
  if (!validPortfolioUrl && !portfolio) {
    fields.portfolio = "Please add a portfolio link or upload a portfolio PDF.";
  }
  if (introduction.length > 2000) {
    fields.introduction = "Please keep your introduction to 2,000 characters or fewer.";
  }
  if (!consent) {
    fields.consent =
      "Please confirm that you consent to MHTechFusion using your application.";
  }
  if (!submissionId || submissionId.length > 100) {
    fields.form = "The form request could not be verified.";
  }

  if (Object.keys(fields).length) return badRequest(fields);

  async function validatePdfContent(file: File) {
    const bytes = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    return String.fromCharCode(...bytes) === "%PDF-";
  }

  if (!(await validatePdfContent(cv!))) {
    return badRequest({ cv: "Please upload a PDF smaller than 10 MB." });
  }
  if (portfolio && !(await validatePdfContent(portfolio))) {
    return badRequest({ portfolio: "Please upload a PDF smaller than 10 MB." });
  }

  const duplicateKey = `${ip}:${submissionId}`;
  if (recentSubmissions.has(duplicateKey)) {
    return Response.json({
      ok: true,
      duplicate: true,
      message: `Thank you. Your application for ${role} has been submitted.`,
    });
  }

  const applicationReference = `MHT-${randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase()}`;
  const submittedAt = new Date();
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return badRequest(
      { form: "We couldn’t submit your application. Please try again." },
      503,
    );
  }

  try {
    const resend = new Resend(apiKey);
    const attachments = [
      {
        filename: safeFilename(cv!.name, "CV.pdf"),
        content: Buffer.from(await cv!.arrayBuffer()),
      },
    ];
    if (portfolio) {
      attachments.push({
        filename: safeFilename(portfolio.name, "Portfolio.pdf"),
        content: Buffer.from(await portfolio.arrayBuffer()),
      });
    }

    const { error } = await resend.emails.send({
      from: "MHTechFusion <website@mhtechfusion.com>",
      to: [RECIPIENT],
      replyTo: email,
      subject: `Job Application | ${role} | ${fullName}`,
      text: [
        `Application reference: ${applicationReference}`,
        `Submission time: ${submittedAt.toISOString()} (UTC)`,
        `Role applied for: ${role}`,
        `Applicant name: ${fullName}`,
        `Applicant email: ${email}`,
        `Phone number: ${phone || "Not supplied"}`,
        `Preferred work arrangement: ${workArrangement}`,
        `Portfolio URL: ${portfolioUrl || "Not supplied"}`,
        `Brief introduction: ${introduction || "Not supplied"}`,
        "Consent status: Consent confirmed",
      ].join("\n"),
      attachments,
    });

    if (error) {
      console.error("Career application delivery failed", {
        applicationReference,
        role,
      });
      return badRequest(
        { form: "We couldn’t submit your application. Please try again." },
        502,
      );
    }
  } catch {
    console.error("Career application delivery error", {
      applicationReference,
      role,
    });
    return badRequest(
      { form: "We couldn’t submit your application. Please try again." },
      502,
    );
  }

  recentSubmissions.set(duplicateKey, now);
  console.info("Career application accepted", {
    applicationReference,
    role,
  });

  return Response.json({
    ok: true,
    reference: applicationReference,
  });
}
