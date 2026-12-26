import { site, type SiteSettings } from "@/data/site";
import type { Project } from "@/data/projects";
import ConnectButton from "./ConnectButton";
import ProjectStrip from "./ProjectStrip";
import SectionLink from "./SectionLink";

/** Headlines longer than this step down a size so they stay in proportion. */
const LONG_HEADLINE = 60;

export default function Hero({
  settings = site as SiteSettings,
  projects = [],
}: {
  settings?: SiteSettings;
  projects?: Project[];
}) {
  const { headline, intro } = settings;
  return (
    <section id="top" className="wrap pb-[clamp(4rem,6vw,6rem)] pt-8 md:pt-14">
      <h1
        className={`t-h1 ${headline.length > LONG_HEADLINE ? "t-h1-long" : ""}`}
      >
        {headline}
      </h1>

      <div className="mt-7 grid gap-7 md:mt-9 lg:grid-cols-12 lg:items-end lg:gap-6">
        <p className="t-lead text-muted lg:col-span-6">{intro}</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
          <ConnectButton className="button button-solid">
            Let&apos;s Talk
          </ConnectButton>
          <SectionLink href="/#work" className="link">
            View Our Work
          </SectionLink>
        </div>
      </div>

      {projects.length > 0 && (
        <div className="mt-10 md:mt-14">
          <ProjectStrip projects={projects} />
        </div>
      )}
    </section>
  );
}
