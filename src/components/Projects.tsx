"use client";

import { useMemo } from "react";
import { projects, type Project } from "@/data/projects";
import { sectionDefaults, type SectionHeadingData } from "@/data/sections";
import ConnectButton from "./ConnectButton";
import { useProjectDialog } from "./ProjectDialog";
import ProjectRows from "./ProjectRows";
import ProjectSheets from "./ProjectSheets";
import SectionHeading from "./SectionHeading";

/** The first projects, in admin order, get a full sheet each. */
const SHEETS = 4;

export default function Projects({
  items = projects,
  heading = sectionDefaults.work,
}: {
  items?: Project[];
  heading?: SectionHeadingData;
}) {
  const { open, dialog } = useProjectDialog();
  const sheets = useMemo(() => items.slice(0, SHEETS), [items]);
  const rows = useMemo(() => items.slice(SHEETS), [items]);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHeading
          kicker={heading.kicker}
          title={heading.title}
          highlight={heading.highlight}
          subtitle={heading.subtitle}
        />
        {items.length === 0 && (
          <ConnectButton className="link mt-8">
            Let&apos;s Talk
          </ConnectButton>
        )}
      </div>
      {sheets.length > 0 && <ProjectSheets items={sheets} open={open} />}
      {rows.length > 0 && <ProjectRows items={rows} open={open} />}
      {dialog}
    </section>
  );
}
