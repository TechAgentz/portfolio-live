import { resources as staticResources, type Resource } from "@/data/resources";
import { sectionDefaults, type SectionHeadingData } from "@/data/sections";
import { Icon } from "./Icons";
import Plate from "./Plate";
import SectionHeading from "./SectionHeading";

const KIND_LABEL: Record<Resource["kind"], string> = {
  catalog: "Catalog",
  brochure: "Brochure",
  other: "Download",
};

export default function Resources({
  items = staticResources,
  heading = sectionDefaults.resources,
}: {
  items?: Resource[];
  heading?: SectionHeadingData;
}) {
  if (items.length === 0) return null;

  return (
    <section id="resources" className="section">
      <div className="wrap">
        <SectionHeading
          kicker={heading.kicker}
          title={heading.title}
          highlight={heading.highlight}
          subtitle={heading.subtitle}
        />

        <ul className="section-body grid gap-x-12 gap-y-10 md:grid-cols-2">
          {items.map((r, i) => (
            <li key={r.fileUrl + i} className="tile flex items-start gap-4 sm:gap-5">
              {r.cover ? (
                <Plate
                  src={r.cover}
                  alt=""
                  zoom={false}
                  sizes="192px"
                  className="h-[72px] w-24 shrink-0"
                />
              ) : (
                <span className="grid h-[72px] w-24 shrink-0 place-items-center rounded bg-paper text-accent">
                  <Icon.file width={26} height={26} aria-hidden />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <h3 className="t-title">
                  <a
                    href={r.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tile-hit"
                  >
                    {r.title}
                  </a>
                </h3>
                {r.description && (
                  <p className="mt-1 line-clamp-2 text-muted">{r.description}</p>
                )}
                <p className="t-small mt-1 text-muted">
                  {[KIND_LABEL[r.kind] ?? KIND_LABEL.other, r.fileSize]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
              <Icon.download
                width={22}
                aria-hidden
                className="mt-1 shrink-0 text-accent"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
