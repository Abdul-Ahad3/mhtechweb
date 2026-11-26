import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHead";
import { LINKEDIN_URL } from "@/lib/constants";
import { CAREERS } from "@/lib/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore entry-level engineering opportunities at MHTechFusion.",
};

const grid = {
  backgroundImage:
    "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
  maskImage: "radial-gradient(ellipse at center, #000 25%, transparent 75%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at center, #000 25%, transparent 75%)",
};

export default function CareersPage() {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={grid}
      />
      <Container className="relative py-16 lg:py-24">
        <SectionHeading
          as="h1"
          align="center"
          eyebrow="Careers"
          title="Build What’s Next With Us"
          description="Join our engineering team and turn ambitious ideas into reliable products."
          className="mx-auto"
        />
        <div className="mt-14 flex items-center justify-between gap-4">
          <h2 className="text-2xl">Open positions</h2>
          <span className="shrink-0 rounded-full bg-tag px-4 py-2 text-sm font-semibold text-navy">
            2 opportunities
          </span>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {CAREERS.map((role) => (
            <article
              key={role.slug}
              className="flex h-full flex-col rounded-2xl border bg-white p-6 shadow-[0_12px_40px_-24px_rgba(17,43,59,0.35)] md:p-8 dark:bg-white"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-steel-dark">
                {role.category}
              </p>
              <h3 className="mt-3 text-2xl">{role.title}</h3>
              <p className="mt-3 text-muted">{role.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key skills">
                {role.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-tag px-3 py-1.5 text-sm font-medium text-navy"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">{role.supportingLine}</p>
              <dl className="mt-6 grid grid-cols-1 gap-x-4 gap-y-3 border-t pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Employment
                  </dt>
                  <dd className="mt-1 text-sm text-navy">{role.employment}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Work arrangement
                  </dt>
                  <dd className="mt-1 text-sm text-navy">{role.workArrangements}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Deadline
                  </dt>
                  <dd className="mt-1 text-sm text-navy">{role.deadline}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Career level
                  </dt>
                  <dd className="mt-1 text-sm text-navy">{role.level}</dd>
                </div>
              </dl>
              <div className="mt-auto pt-6">
                <Button
                  href={`/careers/${role.slug}`}
                  className="w-full sm:w-auto"
                >
                  View role &amp; apply →
                </Button>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Stay Connected on LinkedIn
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}