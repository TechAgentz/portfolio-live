import { site, type SiteSettings } from "@/data/site";
import { Icon } from "./Icons";
import SectionLink from "./SectionLink";

const cols = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/#top" },
      { label: "Expertise", href: "/#expertise" },
      { label: "Our Work", href: "/#work" },
      { label: "Insights", href: "/blog" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/#expertise" },
      { label: "Mobile Apps", href: "/#expertise" },
      { label: "Cloud & DevOps", href: "/#expertise" },
      { label: "AI & Data", href: "/#expertise" },
    ],
  },
];

const linkClass =
  "inline-flex min-h-11 max-w-full items-center text-on-ink underline-offset-4 transition-colors [overflow-wrap:anywhere] hover:text-white hover:underline lg:min-h-9";

export default function Footer({
  settings = site as SiteSettings,
}: {
  settings?: SiteSettings;
}) {
  const site = settings;
  return (
    <footer className="ink-field pb-10 pt-16 lg:pt-24">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <SectionLink href="/#top" className="t-h2 inline-block">
              {site.name}
            </SectionLink>
            <p className="mt-4 max-w-[36ch] text-on-ink">
              {site.tagline}. We design, build, and scale digital products for
              ambitious teams.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <h2 className="font-semibold">{c.title}</h2>
              <ul className="mt-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <SectionLink href={l.href} className={linkClass}>
                      {l.label}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-3">
            <h2 className="font-semibold">Get in Touch</h2>
            <ul className="mt-2 text-on-ink">
              {site.phone && (
                <li>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className={linkClass}
                  >
                    {site.phone}
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                </li>
              )}
              {site.location && <li className="py-1.5">{site.location}</li>}
            </ul>
            <SectionLink href="/#contact" className="link mt-3">
              Start a project
            </SectionLink>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p className="t-small text-on-ink">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="-ml-3 flex sm:-mr-3 sm:ml-0">
            <Social href={site.linkedin} label="LinkedIn">
              <Icon.linkedin width={20} height={20} aria-hidden />
            </Social>
            <Social href={site.twitter} label="Twitter">
              <Icon.twitter width={20} height={20} aria-hidden />
            </Social>
            <Social href={site.github} label="GitHub">
              <Icon.github width={20} height={20} aria-hidden />
            </Social>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  if (!href) return null;
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="grid h-11 w-11 place-items-center text-on-ink transition-colors hover:text-white"
    >
      {children}
    </a>
  );
}
