import { site, type SiteSettings } from "@/data/site";
import { sectionDefaults, type SectionHeadingData } from "@/data/sections";
import ConnectButton from "./ConnectButton";
import { Icon } from "./Icons";

export default function Contact({
  settings = site as SiteSettings,
  heading = sectionDefaults.contact,
}: {
  settings?: SiteSettings;
  heading?: SectionHeadingData;
}) {
  return (
    <section id="contact" className="section bg-surface">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <h2 className="t-h2">{heading.title}</h2>
          {heading.kicker && (
            <p className="mt-5 text-[1.0625rem] font-semibold">
              {heading.kicker}
            </p>
          )}
          {heading.subtitle && (
            <p className="t-lead text-muted">{heading.subtitle}</p>
          )}
          <ConnectButton className="button button-solid mt-8 w-full sm:w-auto">
            Let&apos;s connect <Icon.arrow width={18} aria-hidden />
          </ConnectButton>
        </div>

        <address className="flex flex-col items-start not-italic lg:col-span-4 lg:col-start-9 lg:mt-2">
          {settings.email && (
            <a
              href={`mailto:${settings.email}`}
              className="link max-w-full text-xl [overflow-wrap:anywhere]"
            >
              {settings.email}
            </a>
          )}
          {settings.phone && (
            <a
              href={`tel:${settings.phone.replace(/\s/g, "")}`}
              className="link text-xl"
            >
              {settings.phone}
            </a>
          )}
          {settings.location && (
            <span className="mt-3 text-muted">{settings.location}</span>
          )}
        </address>
      </div>
    </section>
  );
}
