import { site, siteUrl, type SiteSettings } from "@/data/site";
import type { Service } from "@/data/services";
import { getServices } from "@/lib/queries";
import ConnectButton from "./ConnectButton";
import ContactDialog from "./ContactDialog";
import { Icon } from "./Icons";
import Logo from "./Logo";
import SectionLink from "./SectionLink";

const company = {
  title: "Company",
  links: [
    { label: "Home", href: "/#top" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/#work" },
    { label: "Blog", href: "/blog" },
  ],
};

const linkClass =
  "inline-flex min-h-11 max-w-full items-center text-on-ink underline-offset-4 transition-colors [overflow-wrap:anywhere] hover:text-white hover:underline lg:min-h-9";

export default async function Footer({
  settings = site as SiteSettings,
  services: given,
}: {
  settings?: SiteSettings;
  services?: Service[];
}) {
  const site = settings;
  const services = given ?? (await getServices());
  const cols = [
    company,
    {
      title: "Services",
      links: services.map((s) => ({
        label: s.title,
        href: `/services#${s.slug}`,
      })),
    },
  ];
  // Tells search engines who the site belongs to.
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: siteUrl,
    email: site.email,
    telephone: site.phone,
    description: site.intro,
    slogan: site.headline,
    sameAs: [site.linkedin, site.twitter, site.github].filter(Boolean),
    knowsAbout: services.map((s) => s.title),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escaped so text from the admin can't close the script tag.
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      <footer className="ink-field pb-10 pt-16 lg:pt-24">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
            <div className="col-span-2 lg:col-span-5">
              <SectionLink href="/#top" className="inline-block">
                <Logo className="h-12 w-auto max-w-full lg:h-14" zClassName="fill-current" />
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
                    <li key={l.href}>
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
              <ConnectButton className="link mt-3">
                Start a project
              </ConnectButton>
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
      <ContactDialog email={settings.email} />
    </>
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
