import Link from "next/link";
import Container from "@/components/ui/Container";
import ApplicationForm from "@/components/careers/ApplicationForm";
import type { Career } from "@/lib/careers";

export default function CareerDetail({ career }: { career: Career }) {
  return (
    <section className="section-y bg-hero">
      <Container>
        <Link
          href="/careers"
          className="inline-flex min-h-11 items-center font-semibold text-steel-dark underline-offset-4 hover:text-navy hover:underline"
        >
          ← All open positions
        </Link>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)]">
          <article className="rounded-2xl border bg-white p-6 md:p-8 dark:bg-white">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-steel-dark">
              {career.category}
            </p>
            <h1 className="mt-3 text-4xl">{career.title}</h1>
            <dl className="mt-7 grid gap-4 border-y py-6 sm:grid-cols-2">
              {[
                ["Department", career.department],
                ["Employment", career.employment],
                ["Work arrangements", career.workArrangements],
                ["Application deadline", career.deadline],
                ["Level", career.level],
                ["Experience", career.experience],
                ["Education", career.education],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
                  <dd className="mt-1 text-navy">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <h2 className="text-2xl">About the role</h2>
              <div className="mt-4 space-y-4 text-muted">
                {career.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl">Responsibilities</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                {career.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl">Experience level</h2>
              <div className="mt-4 space-y-3 text-muted">
                {career.experienceNote.map((item) => <p key={item}>{item}</p>)}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl">Required skills</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                {career.requiredSkills.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            {career.additionalSections.map((section) => (
              <div className="mt-8" key={section.title}>
                <h2 className="text-2xl">{section.title}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </article>

          <aside className="lg:sticky lg:top-28">
            <ApplicationForm role={career.title} />
          </aside>
        </div>
      </Container>
    </section>
  );
}
