import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSettings } from "@/lib/queries";

export default async function NotFound() {
  const settings = await getSettings();
  return (
    <>
      <Navbar settings={settings} />
      <main id="main" tabIndex={-1} className="wrap section min-h-[60svh]">
        <h1 className="t-h1">Page not found</h1>
        <p className="t-lead mt-5 text-muted">
          The address may be mistyped, or the page may have moved.
        </p>
        <Link href="/" className="button button-solid mt-8">
          Go to the homepage
        </Link>
      </main>
      <Footer settings={settings} />
    </>
  );
}
