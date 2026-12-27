"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SignOut } from "./SignOut";

type Item = { href: string; label: string; exact?: boolean };

const groups: { title?: string; items: Item[] }[] = [
  {
    items: [
      { href: "/techzadmin", label: "Dashboard", exact: true },
      { href: "/techzadmin/messages", label: "Messages" },
    ],
  },
  {
    title: "Your site",
    items: [
      { href: "/techzadmin/projects", label: "Projects" },
      { href: "/techzadmin/services", label: "Services" },
      { href: "/techzadmin/blog", label: "Blog" },
      { href: "/techzadmin/testimonials", label: "Testimonials" },
      { href: "/techzadmin/resources", label: "Catalogs & Brochures" },
      { href: "/techzadmin/expertise", label: "Expertise" },
      { href: "/techzadmin/sections", label: "Section Headings" },
      { href: "/techzadmin/settings", label: "Site Settings" },
    ],
  },
  {
    title: "Not on your site now",
    items: [
      { href: "/techzadmin/team", label: "Team" },
      { href: "/techzadmin/process", label: "Process" },
      { href: "/techzadmin/values", label: "Values" },
    ],
  },
  {
    title: "Account",
    items: [{ href: "/techzadmin/password", label: "Change Password" }],
  },
];

function isActive(pathname: string, { href, exact }: Item) {
  return pathname === href || (!exact && pathname.startsWith(href + "/"));
}

function Unread({ count }: { count: number | null }) {
  if (!count) return null;
  return (
    <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs font-bold leading-none text-accent">
      {count > 99 ? "99+" : count}
      <span className="sr-only"> unread</span>
    </span>
  );
}

/** Shows that the click worked while the page is on its way. */
function Opening() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={`ml-2 h-3 w-3 rounded-full border-2 border-white/80 border-t-transparent transition-opacity delay-150 ${
        pending ? "animate-spin opacity-100" : "opacity-0"
      }`}
    />
  );
}

function Links({
  unread,
  onPick,
}: {
  unread: number | null;
  onPick?: () => void;
}) {
  const pathname = usePathname();
  return groups.map((g, i) => (
    <div key={i} className={i ? "mt-5" : ""}>
      {g.title && (
        <h2 className="mb-1 px-3 text-xs font-semibold text-on-ink">{g.title}</h2>
      )}
      <ul>
        {g.items.map((n) => {
          const active = isActive(pathname, n);
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={onPick}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors lg:min-h-9 ${
                  active ? "bg-accent text-white" : "text-white/90 hover:bg-white/10"
                }`}
              >
                {n.label}
                <Opening />
                {n.href === "/techzadmin/messages" && <Unread count={unread} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  ));
}

function Foot({ email }: { email: string }) {
  return (
    <div className="mt-4 border-t border-white/20 pt-3">
      <a
        href="/"
        target="_blank"
        className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 lg:min-h-9"
      >
        View site ↗
      </a>
      <SignOut />
      <p className="truncate px-3 pt-2 text-xs text-on-ink">{email}</p>
    </div>
  );
}

export function SidebarNav({ unread, email }: { unread: number | null; email: string }) {
  return (
    <>
      <nav aria-label="Admin" className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1">
        <Links unread={unread} />
      </nav>
      <Foot email={email} />
    </>
  );
}

export function MobileNav({ unread, email }: { unread: number | null; email: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="admin-menu"
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 items-center gap-2 rounded-md border border-white/40 px-4 text-sm font-semibold"
      >
        {open ? "Close" : "Menu"}
        {!open && <Unread count={unread} />}
      </button>
      {open && (
        <nav id="admin-menu" aria-label="Admin" className="w-full pt-4">
          <Links unread={unread} onPick={() => setOpen(false)} />
          <Foot email={email} />
        </nav>
      )}
    </>
  );
}
