import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services as builtIn } from "@/data/services";
import { getServices, getSettings } from "@/lib/queries";

export default async function NotFound() {
  // Next builds this into every page, the admin sign-in included, so a database
  // problem here must not take them down.
  const [settings, services] = await Promise.all([
    getSettings().catch(() => undefined),
    getServices().catch(() => builtIn),
  ]);
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="wrap section min-h-[60svh]">
        <h1 className="t-h1">Page not found</h1>
        <p className="t-lead mt-5 text-muted">
          The address may be mistyped, or the page may have moved.
        </p>
        <Link href="/" className="button button-solid mt-8">
          Go to the homepage
        </Link>
      </main>
      <Footer settings={settings} services={services} />
    </>
  );
}
