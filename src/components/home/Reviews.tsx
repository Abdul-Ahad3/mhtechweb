"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHead";
import { getExcerpt, REVIEWS, type Review } from "@/lib/reviews";

// Each loop copy must be wider than the carousel, so short lists are repeated.
const MIN_ITEMS = 4;

// Seconds each card takes to pass; lower is faster.
const SECONDS_PER_CARD = 12;

function ReviewCard({
  review,
  hidden,
  logoFailed,
  onLogoError,
  className = "",
}: {
  review: Review;
  hidden: boolean;
  logoFailed: boolean;
  onLogoError: () => void;
  className?: string;
}) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className={`w-[19rem] shrink-0 sm:w-[26rem] ${className}`}
    >
      <figure className="m-0 flex h-full flex-col rounded-lg border bg-white p-6 sm:p-8">
        <span
          aria-hidden="true"
          className="font-heading text-5xl leading-none text-steel/50"
        >
          “
        </span>
        <blockquote className="mt-2 flex-1 text-navy">
          <p>{getExcerpt(review.text, 160)}</p>
        </blockquote>

        <figcaption className="mt-6 flex items-center gap-4">
          {!logoFailed && (
            <span className="flex h-12 shrink-0 items-center justify-center rounded-md border bg-[#ffffff] px-2.5">
              <Image
                src={review.logo}
                alt=""
                width={96}
                height={40}
                className="h-7 w-auto max-w-24 object-contain"
                onError={onLogoError}
              />
            </span>
          )}
          <span className="min-w-0">
            <span className="block font-semibold text-navy">
              {review.reviewer}
            </span>
            <span className="block text-sm text-muted">{review.company}</span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

export default function ReviewsCarousel() {
  const [failed, setFailed] = useState<Set<string>>(new Set());

  if (REVIEWS.length === 0) return null;

  const repeat = Math.max(1, Math.ceil(MIN_ITEMS / REVIEWS.length));
  const items = Array.from({ length: repeat }).flatMap((_, r) =>
    REVIEWS.map((review) => ({ review, repeated: r > 0 })),
  );

  const markFailed = (id: string) =>
    setFailed((s) => (s.has(id) ? s : new Set(s).add(id)));

  return (
    <section id="reviews" className="section-y border-t">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Reviews"
          title="What clients and collaborators say."
          description="A few words from the companies we have worked with."
        />

        <div className="group mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
          <div
            className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center"
            style={{ animationDuration: `${items.length * SECONDS_PER_CARD}s` }}
          >
            <ul
              aria-label="Client and collaborator reviews"
              className="flex shrink-0 items-stretch gap-6 pr-6 sm:gap-8 sm:pr-8 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 motion-reduce:pr-0"
            >
              {items.map(({ review, repeated }, i) => (
                <ReviewCard
                  key={i}
                  review={review}
                  hidden={repeated}
                  logoFailed={failed.has(review.id)}
                  onLogoError={() => markFailed(review.id)}
                  className={repeated ? "motion-reduce:hidden" : ""}
                />
              ))}
            </ul>

            <ul
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-6 pr-6 sm:gap-8 sm:pr-8 motion-reduce:hidden"
            >
              {items.map(({ review }, i) => (
                <ReviewCard
                  key={i}
                  review={review}
                  hidden
                  logoFailed={failed.has(review.id)}
                  onLogoError={() => markFailed(review.id)}
                />
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/about#reviews" variant="secondary">
            Read All Reviews
          </Button>
        </div>
      </Container>
    </section>
  );
}