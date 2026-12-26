import { expertiseGroups, type Skill } from "@/data/expertise";
import { sectionDefaults, type SectionHeadingData } from "@/data/sections";
import SectionHeading from "./SectionHeading";

type Group = { title: string; icon: string; skills: Skill[] };

export default function Expertise({
  groups = expertiseGroups,
  heading = sectionDefaults.expertise,
}: {
  groups?: Group[];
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
