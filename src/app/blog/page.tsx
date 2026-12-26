import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostTile from "@/components/PostTile";
import SectionHeading from "@/components/SectionHeading";
import { getPosts, getSettings } from "@/lib/queries";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Notes on building, scaling, and shipping digital products from the TechAgents team.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndex() {
  const [posts, settings] = await Promise.all([getPosts(), getSettings()]);
  const [first, ...rest] = posts;

  return (
    <>
      <Navbar settings={settings} />
      <main id="main" tabIndex={-1} className="min-h-[60svh]">
        <div className="wrap pb-[clamp(4.5rem,3rem+6vw,9rem)] pt-12 md:pt-[72px]">
          <SectionHeading
            as="h1"
            kicker="Insights"
            title="Notes from the build"
            highlight="build"
            subtitle="What we've learned designing, shipping, and scaling products for ambitious teams."
          />

          {first ? (
            <div className="section-body">
              <PostTile post={first} lead />
              {rest.length > 0 && (
                <div className="mt-14 grid gap-x-6 gap-y-11 md:grid-cols-2 md:gap-y-14 lg:mt-20">
                  {rest.map((p) => (
                    <PostTile key={p.slug} post={p} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="section-body">
              <p className="t-lead">No posts published yet.</p>
              <Link href="/#work" className="button button-line mt-6">
                View Our Work
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
