"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import Plate from "./Plate";
import { useProjectDialog } from "./ProjectDialog";

/** How many windows show on small, medium and large screens. */
const COUNTS = { s: 4, m: 5, l: 7 };

/** `k` evenly spread indices out of `n`, always including first and last. */
function pick(n: number, k: number): Set<number> {
  if (n <= k) return new Set(Array.from({ length: n }, (_, i) => i));
  return new Set(
    Array.from({ length: k }, (_, i) =>
      Math.floor((i * (n - 1)) / (k - 1) + 0.5)
    )
  );
}

/** A row of windows onto the work. The open one is in colour, the rest in ink. */
export default function ProjectStrip({ projects }: { projects: Project[] }) {
  const last = projects.length - 1;
  const [openIndex, setOpenIndex] = useState(last);
  const { open, dialog } = useProjectDialog();

  if (last < 0) return null;

  const small = pick(projects.length, COUNTS.s);
  const medium = pick(projects.length, COUNTS.m);
  const large = pick(projects.length, COUNTS.l);
  const current = projects[openIndex] ?? projects[last];

  return (
    <>
      <div
        className="strip"
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpenIndex(last)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpenIndex(last);
        }}
      >
        {projects.map((p, i) => {
          if (!small.has(i) && !medium.has(i) && !large.has(i)) return null;
          const isOpen = p === current;
          return (
            <button
              key={p.slug}
              type="button"
              aria-label={`Open case study: ${p.title}`}
              aria-haspopup="dialog"
              data-open={isOpen}
              data-s={small.has(i)}
              data-m={medium.has(i)}
              data-l={large.has(i)}
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setOpenIndex(i)
              }
              onFocus={() => setOpenIndex(i)}
              onClick={(e) => open(p, e.currentTarget)}
              className="strip-window"
            >
              <Plate
                src={p.cover}
                alt=""
                zoom={false}
                awake={isOpen}
                eager={i === last}
                sizes="(max-width: 767px) 620px, (max-width: 1023px) 800px, 1060px"
              />
            </button>
          );
        })}
      </div>
      <p aria-hidden className="mt-3 truncate">
        <span className="font-semibold">{current.title}</span>{" "}
        <span className="ml-1 text-muted">{current.category}</span>
      </p>
      {dialog}
    </>
  );
}
