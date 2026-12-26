"use client";

import { useState } from "react";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { sectionDefaults, type SectionHeadingData } from "@/data/sections";
import { Icon } from "./Icons";
import Plate from "./Plate";
import SectionHeading from "./SectionHeading";

/** Quotes longer than this step down a size. */
const LONG_QUOTE = 260;

export default function Testimonials({
  items = testimonials,
  heading = sectionDefaults.testimonials,
}: {
  items?: Testimonial[];
  heading?: SectionHeadingData;
}) {
  const [index, setIndex] = useState(0);

  if (!items.length) return null;

  const current = index % items.length;
  const step = (d: number) =>
    setIndex((current + d + items.length) % items.length);

  return (
    <section id="testimonials" className="section">
      <div className="wrap">
        <SectionHeading
          kicker={heading.kicker}
          title={heading.title}
          highlight={heading.highlight}
          subtitle={heading.subtitle}
        />

        {/* All quotes share one cell, so the height never jumps. */}
        <div aria-live="polite" className="section-body grid lg:pr-[16.66%]">
          {items.map((t, i) => (
            <figure
              key={i}
              className={`col-start-1 row-start-1 flex min-w-0 flex-col gap-8 ${
                i === current ? "" : "invisible"
              }`}
            >
              <blockquote
                className={`t-quote ${
                  t.quote.length > LONG_QUOTE ? "t-quote-long" : ""
                }`}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-4">
                {t.avatar && (
                  <Plate
                    src={t.avatar}
                    alt=""
                    awake
                    zoom={false}
                    sizes="112px"
                    className="h-14 w-14 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-muted">
                    {[t.role, t.company].filter(Boolean).join(", ")}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {items.length > 1 && (
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous"
              className="button button-line button-square"
            >
              <Icon.arrow width={20} className="rotate-180" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next"
              className="button button-line button-square"
            >
              <Icon.arrow width={20} aria-hidden />
            </button>
            <span className="ml-2 tabular-nums text-muted">
              {current + 1} / {items.length}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
