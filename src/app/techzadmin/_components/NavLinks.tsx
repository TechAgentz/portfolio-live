"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/techzadmin", label: "Dashboard", exact: true },
  { href: "/techzadmin/messages", label: "Messages" },
  { href: "/techzadmin/team", label: "Team" },
  { href: "/techzadmin/projects", label: "Projects" },
  { href: "/techzadmin/services", label: "Services" },
  { href: "/techzadmin/blog", label: "Blog" },
  { href: "/techzadmin/testimonials", label: "Testimonials" },
  { href: "/techzadmin/resources", label: "Catalogs & Brochures" },
  { href: "/techzadmin/expertise", label: "Expertise" },
  { href: "/techzadmin/process", label: "Process" },
  { href: "/techzadmin/values", label: "Values" },
  { href: "/techzadmin/sections", label: "Section Headings" },
  { href: "/techzadmin/settings", label: "Site Settings" },
];

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(href + "/");
}

function Unread({ href, count }: { href: string; count: number | null }) {
  if (href !== "/techzadmin/messages" || !count) return null;
  return (
    <span className="ml-1.5 rounded-full bg-red-600 px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">
      {count > 99 ? "99+" : count}
      <span className="sr-only"> unread</span>
    </span>
  );
}

export function SidebarNav({ unread }: { unread: number | null }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 space-y-1">
      {nav.map((n) => {
        const active = isActive(pathname, n.href, n.exact);
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-accent text-white shadow-[0_6px_18px_-8px_rgba(37,99,235,0.9)]"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                active ? "bg-white" : "bg-slate-500"
              }`}
            />
            {n.label}
            <Unread href={n.href} count={unread} />
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNav({ unread }: { unread: number | null }) {
  const pathname = usePathname();
  return (
    <nav className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
      {nav.map((n) => {
        const active = isActive(pathname, n.href, n.exact);
        return (
          <Link
            key={n.href}
            href={n.href}
            className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              active
                ? "border-accent bg-accent text-white"
                : "border-slate-300 bg-white text-slate-600"
            }`}
          >
            {n.label}
            <Unread href={n.href} count={unread} />
          </Link>
        );
      })}
    </nav>
  );
}
