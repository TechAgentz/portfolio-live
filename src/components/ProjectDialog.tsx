"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Project } from "@/data/projects";
import { Icon } from "./Icons";

type Active = { project: Project; trigger: HTMLElement };

/** Shared open/close state, so the hero strip and the grid behave the same. */
export function useProjectDialog() {
  const [active, setActive] = useState<Active | null>(null);
  return {
    open: (project: Project, trigger: HTMLElement) =>
      setActive({ project, trigger }),
    dialog: active && (
      <ProjectDialog
        key={active.project.slug}
        {...active}
        onClose={() => setActive(null)}
      />
    ),
  };
}

function ProjectDialog({
  project,
  trigger,
  onClose,
}: Active & { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const toContact = useRef(false);
  const pressedBackdrop = useRef(false);
  const titleId = `case-${project.slug}`;

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);

  const close = () => ref.current?.close();

  // Runs for every way out: Close, Escape, backdrop and the contact button.
  const handleClosed = () => {
    onClose();
    const contact = toContact.current
      ? document.getElementById("contact")
      : null;
    if (contact) {
      contact.querySelector("h2")?.focus({ preventScroll: true });
      contact.scrollIntoView();
    } else if (toContact.current) {
      router.push("/#contact"); // opened from a page without the form
    } else {
      // Safari doesn't focus clicked buttons, so return focus explicitly.
      trigger.focus({ preventScroll: true });
    }
  };

  const gallery = project.gallery?.filter(Boolean) ?? [];
  const results = project.results.filter((r) => r.value || r.label);
  const meta = [project.category, project.year].filter(Boolean).join(", ");

  return (
    <dialog
      ref={ref}
      className="case"
      aria-labelledby={titleId}
      onClose={handleClosed}
      // Only a press that starts on the backdrop closes, so selecting text and
      // releasing outside doesn't.
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget) close();
      }}
    >
      <div>
        <div className="sticky top-0 z-10 h-0">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="button button-line button-square absolute right-3 top-3 sm:right-4 sm:top-4"
          >
            <Icon.close width={20} aria-hidden />
          </button>
        </div>

        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.title}
            width={1568}
            height={709}
            sizes="(max-width: 767px) 100vw, 1080px"
            loading="eager"
            className="case-cover"
            style={
              project.cover.includes("images.unsplash.com")
                ? { aspectRatio: "3 / 2", objectPosition: "50% 50%" }
                : undefined
            }
          />
        ) : (
          <div className="h-16" />
        )}

        <div className="p-5 pb-8 sm:p-8 lg:p-12">
          <h2 id={titleId} className="t-h2 max-w-none">
            {project.title}
          </h2>
          {meta && <p className="mt-3 text-muted">{meta}</p>}
          {project.summary && <p className="t-lead mt-6">{project.summary}</p>}

          {/* On phones the results follow the summary; on desktop, the story. */}
          <div className="flex flex-col">
            {results.length > 0 && (
              <dl className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-x-8 gap-y-7 lg:order-2 lg:mt-14">
                {results.map((r, i) => (
                  <div key={i} className="flex flex-col">
                    <dt className="t-small order-2 mt-2 max-w-[36ch] text-muted">
                      {r.label}
                    </dt>
                    <dd className="order-1 break-words text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-accent">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-10 grid gap-10 lg:order-1 lg:mt-12 lg:grid-cols-12 lg:gap-6">
              <div className="space-y-8 lg:col-span-7">
                {project.challenge && (
                  <Story title="The challenge" body={project.challenge} />
                )}
                {project.solution && (
                  <Story title="What we built" body={project.solution} />
                )}
              </div>
              <div className="space-y-6 lg:col-span-4 lg:col-start-9">
                {project.client && (
                  <div>
                    <h3 className="font-semibold">Client</h3>
                    <p className="text-muted">{project.client}</p>
                  </div>
                )}
                {project.tags.length > 0 && (
                  <p className="text-muted">{project.tags.join(", ")}</p>
                )}
              </div>
            </div>
          </div>

          {project.demoVideo && (
            <div className="mt-12">
              <h3 className="t-title">Demo</h3>
              <video
                src={project.demoVideo}
                controls
                playsInline
                preload="metadata"
                className="mt-4 w-full rounded bg-black"
              />
            </div>
          )}

          {gallery.length > 0 && (
            <div className="mt-12">
              <h3 className="t-title">Gallery</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {gallery.map((src, i) => (
                  <div
                    key={src + i}
                    className="relative aspect-[3/2] overflow-hidden rounded bg-paper"
                  >
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 480px"
                      className="object-cover object-left-top"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              toContact.current = true;
              close();
            }}
            className="button button-solid mt-12 w-full sm:w-auto"
          >
            Start a similar project <Icon.arrow width={18} aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
}

function Story({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="t-title">{title}</h3>
      <p className="mt-2 max-w-[65ch] text-muted">{body}</p>
    </div>
  );
}
