"use client";

import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";
import Plate from "./Plate";
import { useProjectDialog } from "./ProjectDialog";

/** One card per service. Its projects open the same case studies as the homepage. */
export default function ServiceCards({
  services,
  projects,
}: {
  services: Service[];
  projects: Project[];
}) {
  const { open, dialog } = useProjectDialog();

  return (
    <>
      <ul className="service-grid section-body">
        {services.map((s, i) => {
          // A project deleted in the admin panel simply drops off its card.
          const proof = s.projects.flatMap(
            (slug) => projects.find((p) => p.slug === slug) ?? []
          );
          return (
            <li key={s.slug} id={s.slug} className="tile service-card">
              <Plate
                src={s.cover || (proof[0]?.cover ?? "")}
                alt=""
                eager={i < 3}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px"
                className="service-plate"
              />
              <h2 className="t-title service-title">{s.title}</h2>
              <p className="text-muted">{s.summary}</p>
              <ul className="service-includes">
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {proof.length > 0 && (
                <div className="service-proof">
                  <h3 className="t-small text-muted">See it in our work</h3>
                  {proof.map((p) => (
                    <button
                      key={p.slug}
                      type="button"
                      aria-label={`Open case study: ${p.title}`}
                      aria-haspopup="dialog"
                      onClick={(e) => open(p, e.currentTarget)}
                      className="link text-left"
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {dialog}
    </>
  );
}
