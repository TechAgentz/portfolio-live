import { expertiseGroups, type Skill } from "@/data/expertise";
import { sectionDefaults, type SectionHeadingData } from "@/data/sections";
import { services as defaults, type Service } from "@/data/services";
import SectionHeading from "./SectionHeading";
import SectionLink from "./SectionLink";

type Group = { title: string; icon: string; skills: Skill[] };

export default function Expertise({
  groups = expertiseGroups,
  services = defaults,
  heading = sectionDefaults.expertise,
}: {
  groups?: Group[];
  services?: Service[];
  heading?: SectionHeadingData;
}) {
  return (
    <section id="expertise" className="ink-field section">
      <div className="wrap">
        <SectionHeading
          tone="ink"
          kicker={heading.kicker}
          title={heading.title}
          subtitle={heading.subtitle}
        />

        <ul className="section-body grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug} className="border-t border-on-ink/50">
              <SectionLink
                href={`/services#${s.slug}`}
                className="t-title flex min-h-[72px] items-center py-4 underline-offset-[6px] hover:underline"
              >
                {s.title}
              </SectionLink>
            </li>
          ))}
        </ul>
        <SectionLink href="/services" className="button button-invert mt-10">
          See all services
        </SectionLink>

        {groups.length > 0 && (
          <div className="section-body grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="t-title">{group.title}</h3>
                <ul className="mt-3 leading-[1.75] text-on-ink">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
