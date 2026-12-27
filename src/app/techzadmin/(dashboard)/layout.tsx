import Link from "next/link";
import { countUnread } from "@/lib/messages";
import { requireSignIn } from "@/lib/session";
import { Toaster } from "../_components/toast";
import { SidebarNav, MobileNav } from "../_components/NavLinks";
import { LogoIcon } from "@/components/Logo";

export const dynamic = "force-dynamic";

// No loading.tsx in here: with one, Next 16.2 often doesn't show a change made
// on the page (a delete, "Mark as read") until the next click.
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { email } = await requireSignIn();
  const unread = await countUnread();

  const brand = (
    <Link href="/techzadmin" className="flex items-center gap-2.5">
      <LogoIcon className="h-9 w-9" />
      <span className="text-sm font-semibold leading-tight text-white">
        TechAgentz
        <span className="block text-xs font-normal text-on-ink">Admin panel</span>
      </span>
    </Link>
  );

  return (
    <div className="theme-light min-h-screen bg-background text-foreground">
      <Toaster />
      <div className="lg:flex">
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col admin-menu bg-foreground p-4 lg:flex">
          <div className="mb-6 px-2 pt-1">{brand}</div>
          <SidebarNav unread={unread} email={email} />
        </aside>

        <header className="flex flex-wrap items-center justify-between admin-menu bg-foreground p-3 text-white lg:hidden">
          {brand}
          <MobileNav unread={unread} email={email} />
        </header>

        <main id="main" className="min-w-0 flex-1 px-4 pb-24 pt-6 lg:px-10 lg:pt-8">
          <div className="mx-auto max-w-4xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
