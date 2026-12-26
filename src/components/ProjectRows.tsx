"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { projectFigure, projectMeta } from "./ProjectSheets";
import Shot from "./Shot";

/** Rows shown before "View Full Portfolio" reveals the rest. */
const INITIAL = 8;

const SIZES = "(max-width: 767px) 480px, 900px";

/** The projects that don't get a sheet, as one large line each. */
export default function ProjectRows({
  items,
  open,
}: {
  items: Project[];
  open: (project: Project, trigger: HTMLElement) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [centred, setCentred] = useState<string>();
  const ref = useRef<HTMLUListElement>(null);

  // Without hover, the row crossing the middle of the screen is in colour.
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          const { slug } = (target as HTMLElement).dataset;
          setCentred((c) => (isIntersecting ? slug : c === slug ? undefined : c));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const row of list.children) io.observe(row);
    return () => io.disconnect();
  }, [items]);

  // The button that reveals the rest disappears, so hand focus to the first
  // project it revealed.
  useEffect(() => {
    if (!expanded) return;
    ref.current?.children[INITIAL]
      ?.querySelector("button")
      ?.focus({ preventScroll: true });
  }, [expanded]);

  return (
    <>
      <ul ref={ref} className="prows">
        {items.map((p, i) => {
          const figure = projectFigure(p);
          const meta = projectMeta(p);
          return (
            <li
              key={p.slug}
              data-slug={p.slug}
              data-awake={centred === p.slug}
              hidden={!expanded && i >= INITIAL}
              className="prow"
            >
              <span aria-hidden className="prow-flood" />
              <div className="prow-in">
                <div className="prow-main">
                  <h3 className="prow-title">
                    <button
                      type="button"
                      aria-label={`Open case study: ${p.title}`}
                      aria-haspopup="dialog"
                      onClick={(e) => open(p, e.currentTarget)}
                      className="prow-hit"
                    >
                      {p.title}
                    </button>
                  </h3>
                  {meta && <p className="prow-meta">{meta}</p>}
                </div>
                {figure && (
                  <p className="prow-figure">
                    <b>{figure.value}</b> <span>{figure.label}</span>
                  </p>
                )}
                <div aria-hidden className="prow-thumb">
                  <Shot src={p.cover} mode="ink" small sizes={SIZES} />
                  <Shot src={p.cover} mode="live" small sizes={SIZES} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {!expanded && items.length > INITIAL && (
        <div className="wrap">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="button button-line mt-12 md:mt-16"
          >
            View Full Portfolio
          </button>
        </div>
      )}
    </>
  );
}
