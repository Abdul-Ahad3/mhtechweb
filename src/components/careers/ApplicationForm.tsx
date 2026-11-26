"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { CareerRole } from "@/lib/careers";

type Errors = Record<string, string>;

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function validPdf(file: File | null) {
  return Boolean(file && file.size > 0 && file.size <= MAX_FILE_SIZE);
}

export default function ApplicationForm({ role }: { role: CareerRole }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function hasPdfSignature(file: File) {
    const bytes = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    return String.fromCharCode(...bytes) === "%PDF-";
  }

  async function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const nextErrors: Errors = {};
    const fullName = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const arrangement = String(data.get("workArrangement") ?? "");
    const cv = data.get("cv");
    const portfolio = data.get("portfolio");
    const portfolioUrl = String(data.get("portfolioUrl") ?? "").trim();
    const introduction = String(data.get("introduction") ?? "");
    const consent = data.get("consent") === "on";

    if (!fullName) nextErrors.fullName = "Please enter your full name.";
    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone && !/^[+\d][+\d\s().-]{5,}$/.test(phone)) {
      nextErrors.phone = "Please enter a valid international phone number.";
    }
    if (!["Remote", "Hybrid", "On-site"].includes(arrangement)) {
      nextErrors.workArrangement = "Please select a preferred work arrangement.";
    }

    if (!(cv instanceof File) || cv.size === 0) {
      nextErrors.cv = "Please upload your CV.";
    } else if (
      !validPdf(cv) ||
      (cv.type && cv.type !== "application/pdf") ||
      !(await hasPdfSignature(cv))
    ) {
      nextErrors.cv = "Please upload a PDF smaller than 10 MB.";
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
        nextErrors.portfolioUrl = "Please enter a valid HTTP or HTTPS portfolio link.";
      }
    }

    if (portfolio instanceof File && portfolio.size > 0) {
      if (
        !validPdf(portfolio) ||
        (portfolio.type && portfolio.type !== "application/pdf") ||
        !(await hasPdfSignature(portfolio))
      ) {
        nextErrors.portfolio = "Please upload a PDF smaller than 10 MB.";
      }
    }

    if (!validPortfolioUrl && (!(portfolio instanceof File) || portfolio.size === 0)) {
      nextErrors.portfolio = "Please add a portfolio link or upload a portfolio PDF.";
    }
    if (introduction.length > 2000) {
      nextErrors.introduction = "Please keep your introduction to 2,000 characters or fewer.";
    }
    if (!consent) {
      nextErrors.consent =
        "Please confirm that you consent to MHTechFusion using your application.";
    }

    return nextErrors;
  }

  function clearError(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = event.target.name;
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;

    setStatus("");
    const nextErrors = await validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>("[aria-invalid='true']")
          ?.focus();
      });
      return;
    }

    setSubmitting(true);
    const formData = new FormData(form);
    formData.set("role", role);
    formData.set("submissionId", crypto.randomUUID());

    try {
      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { ok?: boolean; error?: string; fields?: Errors };
      if (!response.ok) {
        setErrors(result.fields ?? {});
        setStatus(result.error ?? "We couldn’t submit your application. Please try again.");
        return;
      }
      form.reset();
      setErrors({});
      setStatus(`Thank you. Your application for ${role} has been submitted.`);
    } catch {
      setStatus("We couldn’t submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const fieldClass =
    "mt-2 min-h-12 w-full rounded-md border border-border bg-background px-4 py-3 text-navy placeholder:text-muted focus:border-steel";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border bg-white p-6 shadow-[0_12px_40px_-24px_rgba(17,43,59,0.35)] md:p-8 dark:bg-white"
    >
      <h2 className="text-2xl">Apply for this role</h2>
      <p className="mt-2 text-muted">{role}</p>

      <div className="mt-6 grid gap-5">
        <div>
          <label htmlFor="fullName" className="font-semibold">Full name *</label>
          <input id="fullName" name="fullName" type="text" required className={fieldClass}
            aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "fullName-error" : undefined}
            onChange={clearError} />
          {errors.fullName && <p id="fullName-error" className="mt-2 text-sm text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="font-semibold">Email address *</label>
          <input id="email" name="email" type="email" required className={fieldClass}
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined}
            onChange={clearError} />
          {errors.email && <p id="email-error" className="mt-2 text-sm text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="font-semibold">Phone number</label>
          <input id="phone" name="phone" type="tel" className={fieldClass}
            aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined}
            onChange={clearError} />
          {errors.phone && <p id="phone-error" className="mt-2 text-sm text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="workArrangement" className="font-semibold">Preferred work arrangement *</label>
          <select id="workArrangement" name="workArrangement" required defaultValue="" className={fieldClass}
            aria-invalid={Boolean(errors.workArrangement)} aria-describedby={errors.workArrangement ? "workArrangement-error" : undefined}
            onChange={clearError}>
            <option value="" disabled>Select an option</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
          {errors.workArrangement && <p id="workArrangement-error" className="mt-2 text-sm text-red-700">{errors.workArrangement}</p>}
        </div>

        <div>
          <label htmlFor="cv" className="font-semibold">CV / résumé *</label>
          <input id="cv" name="cv" type="file" accept="application/pdf,.pdf" required
            className="mt-2 block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-navy file:px-4 file:py-3 file:font-semibold file:text-white"
            aria-invalid={Boolean(errors.cv)} aria-describedby={errors.cv ? "cv-error" : undefined}
            onChange={clearError} />
          {errors.cv && <p id="cv-error" className="mt-2 text-sm text-red-700">{errors.cv}</p>}
        </div>

        <fieldset>
          <legend className="font-semibold">Portfolio *</legend>
          <div className="mt-2">
            <label htmlFor="portfolioUrl" className="text-sm">Portfolio website or repository</label>
            <input id="portfolioUrl" name="portfolioUrl" type="url" placeholder="https://"
              className={fieldClass} aria-invalid={Boolean(errors.portfolioUrl)}
              aria-describedby={errors.portfolioUrl ? "portfolioUrl-error" : errors.portfolio ? "portfolio-error" : undefined}
              onChange={clearError} />
            {errors.portfolioUrl && <p id="portfolioUrl-error" className="mt-2 text-sm text-red-700">{errors.portfolioUrl}</p>}
          </div>
          <p className="my-3 text-center text-sm font-semibold text-muted">or</p>
          <div>
            <label htmlFor="portfolio" className="text-sm">Upload portfolio</label>
            <input id="portfolio" name="portfolio" type="file" accept="application/pdf,.pdf"
              className="mt-2 block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-navy file:px-4 file:py-3 file:font-semibold file:text-white"
              aria-invalid={Boolean(errors.portfolio)}
              aria-describedby={errors.portfolio ? "portfolio-error" : undefined}
              onChange={clearError} />
            {errors.portfolio && <p id="portfolio-error" className="mt-2 text-sm text-red-700">{errors.portfolio}</p>}
          </div>
        </fieldset>

        <div>
          <label htmlFor="introduction" className="font-semibold">Brief introduction</label>
          <textarea id="introduction" name="introduction" rows={5} maxLength={2000} className={fieldClass}
            aria-invalid={Boolean(errors.introduction)} aria-describedby={errors.introduction ? "introduction-error" : "introduction-help"}
            onChange={clearError} />
          <p id="introduction-help" className="mt-1 text-xs text-muted">Maximum 2,000 characters</p>
          {errors.introduction && <p id="introduction-error" className="mt-2 text-sm text-red-700">{errors.introduction}</p>}
        </div>

        <div>
          <label className="flex items-start gap-3">
            <input id="consent" name="consent" type="checkbox" required className="mt-1 size-4"
              aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined}
              onChange={clearError} />
            <span>I consent to MHTechFusion using my details and uploaded documents to review my application.</span>
          </label>
          {errors.consent && <p id="consent-error" className="mt-2 text-sm text-red-700">{errors.consent}</p>}
        </div>

        <button type="submit" disabled={submitting}
          className="h-12 rounded-md bg-navy px-6 font-semibold text-white hover:bg-steel-dark disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? "Submitting…" : "Submit application"}
        </button>
      </div>

      {status && (
        <p
          role="status"
          aria-live="polite"
          className="mt-5 rounded-md border border-border bg-hero px-4 py-3 text-sm"
        >
          {status}
        </p>
      )}

    </form>
  );
}
