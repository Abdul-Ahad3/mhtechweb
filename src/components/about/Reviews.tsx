"use client";

import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHead";
import { REVIEWS } from "@/lib/reviews";

const iconBtn =
  "inline-flex h-11 w-11 items-center justify-center rounded-md border bg-white text-navy hover:border-steel";

const displayUrl = (url: string) =>
  url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Set<string>>(new Set());

  const count = REVIEWS.length;
  const go = (i: number) => setIndex((i + count) % count);

  return (
    <section id="reviews" className="section-y border-b">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Reviews"
          title="What Our Clients Say"
          description="Building lasting partnerships through engineering expertise, collaboration, and reliable delivery."
        />

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Client and collaborator reviews"
          className="mx-auto mt-12 max-w-4xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(index - 1);
            if (e.key === "ArrowRight") go(index + 1);
          }}
        >
          <div aria-live="polite" className="overflow-hidden rounded-lg border bg-white">
            <div
              className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {REVIEWS.map((review, i) => (
                <figure
                  key={review.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  inert={i !== index}
                  className="m-0 flex w-full shrink-0 flex-col p-8 sm:p-12"
                >
                  <span
                    aria-hidden="true"
                    className="font-heading text-6xl leading-none text-steel/50"
                  >
                    “
                  </span>
                  <blockquote className="mt-2 text-lg leading-relaxed text-navy sm:text-xl">
                    <p>{review.text}</p>
                  </blockquote>

                  <figcaption className="mt-10 flex flex-wrap items-center gap-5 border-t pt-6">
                    {!failed.has(review.id) && (
                      <span className="flex h-14 shrink-0 items-center justify-center rounded-md border bg-[#ffffff] px-3">
                        <Image
                          src={review.logo}
                          alt=""
                          width={120}
                          height={48}
                          className="h-15 w-auto max-w-28 object-contain"
                          onError={() =>
                            setFailed((s) => new Set(s).add(review.id))
                          }
                        />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold text-navy">
                        {review.reviewer}
                      </span>
                      <span className="block text-muted">{review.company}</span>
                      {review.project && (
                        <span className="block text-sm text-muted">
                          Project: {review.project}
                        </span>
                      )}
                      {review.website && (
                        <a
                          href={review.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center text-sm font-medium text-steel-dark underline-offset-4 hover:text-navy hover:underline"
                        >
                          {displayUrl(review.website)}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => go(index - 1)}
              className={iconBtn}
            >
              <Icon>
                <path d="M11 4L6 9l5 5" />
              </Icon>
            </button>

            <div className="flex items-center">
              {REVIEWS.map((review, i) => (
                <button
                  key={review.id}
                  type="button"
                  aria-label={`Go to review ${i + 1}: ${review.company}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className="flex h-11 w-7 items-center justify-center"
                >
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === index ? "bg-steel-dark" : "bg-border"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Next review"
              onClick={() => go(index + 1)}
              className={iconBtn}
            >
              <Icon>
                <path d="M7 4l5 5-5 5" />
              </Icon>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}