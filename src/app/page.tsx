import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Resources from "@/components/Resources";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
  getProjects,
  getTestimonials,
  getExpertise,
  getServices,
  getSettings,
  getSections,
  getResources,
} from "@/lib/queries";

// Re-read the database at most every 10 minutes. Saving in the admin also
// refreshes this page straight away.
export const revalidate = 600;

export async function generateMetadata(): Promise<Metadata> {
  const { name, headline, intro } = await getSettings();
  const title = `${name} — ${headline}`;
  return {
    title: { absolute: title },
    description: intro,
    openGraph: {
      type: "website",
      url: "/",
      siteName: name,
      title,
      description: intro,
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title, description: intro },
  };
}

export default async function Home() {
  const [settings, projects, testimonials, expertise, services, sections, resources] =
    await Promise.all([
      getSettings(),
      getProjects(),
      getTestimonials(),
      getExpertise(),
      getServices(),
      getSections(),
      getResources(),
    ]);

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero settings={settings} projects={projects} />
        <Expertise groups={expertise} services={services} heading={sections.expertise} />
        <Projects items={projects} heading={sections.work} />
        <Testimonials items={testimonials} heading={sections.testimonials} />
        <Resources items={resources} heading={sections.resources} />
        <Contact settings={settings} heading={sections.contact} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
