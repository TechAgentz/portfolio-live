import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import SectionLink from "@/components/SectionLink";
import ServiceCards from "@/components/ServiceCards";
import {
  getProjects,
  getSections,
  getServices,
  getSettings,
} from "@/lib/queries";

export const revalidate = 600;

export async function generateMetadata(): Promise<Metadata> {
  const services = await getServices();
  return {
    title: "Services",
    description: `What the TechAgents team can do for you: ${services
      .map((s) => s.title)
      .join(", ")}.`,
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage() {
  const [services, projects, settings, { services: heading }] =
    await Promise.all([
      getServices(),
      getProjects(),
      getSettings(),
      getSections(),
    ]);

  return (
    <>
      <Navbar settings={settings} />
      <main id="main" tabIndex={-1}>
        <div className="wrap pb-[clamp(4.5rem,3rem+6vw,9rem)] pt-12 md:pt-[72px]">
          <SectionHeading
            as="h1"
            kicker={heading.kicker}
            title={heading.title}
            highlight={heading.highlight}
            subtitle={heading.subtitle}
          />
          <ServiceCards services={services} projects={projects} />
        </div>

        <section className="section bg-surface">
          <div className="wrap flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="t-h2">Not sure which one you need?</h2>
              <p className="t-lead mt-5 text-muted">
                Tell us what slows your team down and we&apos;ll suggest where to
                start.
              </p>
            </div>
            <SectionLink
              href="/#contact"
              className="button button-solid w-full shrink-0 sm:w-auto"
            >
              Let&apos;s Talk
            </SectionLink>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
