"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

/**
 * A link to a homepage section, e.g. `/#work`. Next ignores a click on a hash
 * that is already in the URL, so scroll there ourselves in that case.
 */
export default function SectionLink({
  href,
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        const hash = href.slice(href.indexOf("#"));
        if (window.location.pathname === "/" && window.location.hash === hash) {
          document.getElementById(hash.slice(1))?.scrollIntoView();
        }
      }}
    />
  );
}
