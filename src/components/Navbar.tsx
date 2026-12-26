"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site, type SiteSettings } from "@/data/site";
import ConnectButton, { openContact } from "./ConnectButton";
import { Icon } from "./Icons";
import SectionLink from "./SectionLink";

/** Homepage sections, plus the standalone /services, /about and /blog pages. */
const links = [
  { href: "/#top", label: "Overview" },
  { href: "/services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar({
  settings = site as SiteSettings,
}: {
  settings?: SiteSettings;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;

    // rAF-throttled so rects are read at most once per frame.
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
      // Every section counts, so a link goes quiet once its section is past.
      let current = "top";
      for (const el of document.querySelectorAll("main > section[id]")) {
        if (el.getBoundingClientRect().top <= 140) current = el.id;
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    // The menu is phone-only, so close it when the screen outgrows it.
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const page = ["/services", "/about", "/blog"].find((p) => pathname?.startsWith(p));
  const activeHref = page ?? `/#${activeSection}`;
  const currentFor = (href: string) =>
    href !== activeHref ? undefined : page ? "page" : "location";

  return (
    <header
      // Tabbing past the last link would land behind the full-screen menu.
      onBlur={(e) => {
        if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
      className={`sticky top-0 z-50 border-b bg-background transition-colors ${
        scrolled || open ? "border-border" : "border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <SectionLink
          href="/#top"
          onClick={() => setOpen(false)}
          className="flex min-h-11 min-w-0 items-center gap-3"
        >
          <span
            aria-hidden
            className="grid h-8 min-w-8 shrink-0 place-items-center rounded bg-accent px-1 text-sm font-semibold text-white"
          >
            {settings.brandMark}
          </span>
          <span className="truncate text-lg font-semibold tracking-[-0.01em]">
            {settings.name}
          </span>
        </SectionLink>

        <div className="hidden shrink-0 items-center gap-8 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-8">
            {links.slice(1).map((l) => (
              <SectionLink
                key={l.href}
                href={l.href}
                aria-current={currentFor(l.href)}
                className="nav-link"
              >
                {l.label}
              </SectionLink>
            ))}
          </nav>
          <ConnectButton className="button button-line min-h-11">
            Contact Us
          </ConnectButton>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2.5 grid h-11 w-11 shrink-0 cursor-pointer place-items-center md:hidden"
        >
          {open ? <Icon.close aria-hidden /> : <Icon.menu aria-hidden />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="wrap fixed inset-x-0 bottom-0 top-[65px] flex flex-col justify-between gap-8 overflow-y-auto bg-background pb-8 pt-4 md:hidden"
        >
          <nav aria-label="Primary" className="flex flex-col">
            {links.map((l) => (
              <SectionLink
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={currentFor(l.href)}
                className="nav-link min-h-14 text-[1.75rem] font-semibold tracking-[-0.02em]"
              >
                {l.label}
              </SectionLink>
            ))}
          </nav>
          <button
            type="button"
            aria-haspopup="dialog"
            // This button goes away with the menu, so focus returns to the toggle.
            onClick={() => {
              setOpen(false);
              openContact(toggleRef.current);
            }}
            className="button button-solid w-full"
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}
