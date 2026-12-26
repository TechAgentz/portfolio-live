"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/data/projects";
import Shot from "./Shot";

type Open = (project: Project, trigger: HTMLElement) => void;

/** The flood starts and ends this share of a sheet's height before it lands. */
const FLOOD_FROM = 0.8;
const FLOOD_TO = 0.12;

export const projectMeta = (p: Project) =>
  [p.category, p.year].filter(Boolean).join(", ");

export const projectFigure = (p: Project) => p.results.find((r) => r.value);

/**
 * Full-width sheets that stick and slide over one another. Each arrives in
 * cobalt ink and is flooded with colour, left to right, as it lands. A covered
 * sheet leaves its title showing, so the pile ends up as an index.
 */
export default function ProjectSheets({
  items,
  open,
}: {
  items: Project[];
  open: Open;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [near, setNear] = useState(false);

  // Fetch the pictures a screen early, so no sheet lands empty.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll position drives the flood. The finished face sits in a window
  // with a fixed slanted edge, which slides in while its content slides back by
  // the same amount. Only transforms change, so nothing is repainted while
  // scrolling. (Animating the clip-path itself repaints the sheet every frame.)
  useEffect(() => {
    const stack = ref.current;
    if (!stack) return;
    const sheets = [...stack.querySelectorAll<HTMLElement>(".sheet")];
    const views = sheets.map(
      (s) => s.querySelector<HTMLElement>(".sheet-window")!
    );
    const faces = sheets.map((s) => s.querySelector<HTMLElement>(".face-live")!);
    const written: number[] = [];
    let marks: { land: number; h: number }[] = [];
    let width = 0;
    let slant = 0;
    let sticky = true;

    const flood = (i: number, f: number) => {
      const view = views[i].style;
      const face = faces[i].style;
      if (f === 1) {
        view.clipPath = view.transform = view.visibility = face.transform = "";
        return;
      }
      // Whole pixels keep the text crisp on the way.
      const x = Math.round(f * (width + slant) - width);
      view.visibility = f === 0 ? "hidden" : "";
      view.clipPath = `polygon(0 0, 100% 0, calc(100% - ${slant}px) 100%, 0 100%)`;
      view.transform = `translateX(${x}px)`;
      face.transform = `translateX(${-x}px)`;
    };
    let frame = 0;

    const paint = () => {
      frame = 0;
      const y = window.scrollY;
      marks.forEach(({ land, h }, i) => {
        const away = (land - y) / h; // 1: just below the screen, 0: landed
        const f = sticky
          ? Math.min(1, Math.max(0, (FLOOD_FROM - away) / (FLOOD_FROM - FLOOD_TO)))
          : 1;
        if (written[i] !== f) {
          flood(i, f);
          written[i] = f;
        }
        // Layers are prepared before the sheet comes into view.
        const moving = String(sticky && away > 0 && away < 1.2);
        if (sheets[i].dataset.moving !== moving) {
          sheets[i].dataset.moving = moving;
        }
        // A little after the next sheet lands, so scrolling back never flashes.
        const above = marks[i + 1];
        const covered = String(!!above && y > above.land + above.h * 0.1);
        if (sheets[i].dataset.covered !== covered) {
          sheets[i].dataset.covered = covered;
        }
      });
    };

    // Measured from the stack, since a stuck sheet's own box moves.
    const measure = () => {
      let y = stack.getBoundingClientRect().top + window.scrollY;
      width = stack.clientWidth;
      slant = Math.round(width * (width < 768 ? 0.24 : 0.09));
      sticky = getComputedStyle(sheets[0]).position === "sticky";
      written.length = 0;
      marks = sheets.map((el) => {
        const css = getComputedStyle(el);
        y += parseFloat(css.marginTop) || 0;
        const h = el.offsetHeight;
        const land = y - (parseFloat(css.top) || 0);
        y += h;
        return { land, h };
      });
      paint();
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(paint);
    };

    // Tabbing to a sheet lands it, so the focused project is the one on top.
    // Focus returning from the dialog must not move the page.
    let byTab = false;
    const onKey = (e: KeyboardEvent) => {
      byTab = e.key === "Tab";
    };
    const onPointer = () => {
      byTab = false;
    };
    const onFocus = (e: FocusEvent) => {
      const sheet = (e.target as HTMLElement).closest<HTMLElement>(".sheet");
      if (!byTab || !sheet || getComputedStyle(sheet).position !== "sticky") {
        return;
      }
      window.scrollTo({ top: marks[sheets.indexOf(sheet)].land + 8 });
    };

    measure();
    stack.dataset.live = "";
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("pointerdown", onPointer, true);
    stack.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("pointerdown", onPointer, true);
      stack.removeEventListener("focusin", onFocus);
      delete stack.dataset.live;
    };
  }, [items]);

  return (
    <ul ref={ref} className="stack section-body">
      {items.map((p, i) => (
        <li key={p.slug} className="sheet" style={{ "--i": i } as CSSProperties}>
          {/* Outside both faces, so the whole sheet stays clickable while
              either of them is clipped. */}
          <h3>
            <button
              type="button"
              aria-label={`Open case study: ${p.title}`}
              aria-haspopup="dialog"
              onClick={(e) => open(p, e.currentTarget)}
              className="sheet-hit"
            />
          </h3>
          <Face project={p} mode="ink" eager={near} />
          <div className="sheet-window">
            <Face project={p} mode="live" eager={near} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Face({
  project: p,
  mode,
  eager,
}: {
  project: Project;
  mode: "ink" | "live";
  eager: boolean;
}) {
  const figure = projectFigure(p);
  const meta = projectMeta(p);
  const bare = !figure && !p.summary && !meta;
  const go = (
    <span aria-hidden className="sheet-go">
      Open case study
    </span>
  );

  return (
    <div
      className={`face face-${mode}`}
      data-figure={!!figure}
      data-bare={bare}
      aria-hidden={mode === "ink" || undefined}
    >
      <div className="sheet-tab">
        <span aria-hidden className="sheet-title">
          {p.title}
        </span>
        {meta && (
          <span aria-hidden className="sheet-meta">
            {meta}
          </span>
        )}
      </div>
      <div className="sheet-body">
        <div className="sheet-split">
          {!bare && (
            <div className="sheet-copy">
              {figure && (
                <p
                  className="sheet-figure"
                  style={{ "--n": figure.value.length } as CSSProperties}
                >
                  {figure.value}
                </p>
              )}
              {figure?.label && <p className="sheet-label">{figure.label}</p>}
              {meta && <p className="sheet-cat">{meta}</p>}
              {p.summary && <p className="sheet-summary">{p.summary}</p>}
              {go}
            </div>
          )}
          <Shot
            src={p.cover}
            mode={mode}
            eager={eager}
            sizes="(max-width: 767px) 1100px, 1700px"
            fallback={
              <div className="sheet-poster">
                <span aria-hidden className="sheet-poster-title">
                  {p.title}
                </span>
                {bare && go}
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
}
