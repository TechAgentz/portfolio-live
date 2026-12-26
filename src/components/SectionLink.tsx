"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

/**
 * A link to a page or a section of one, e.g. `/#work`. Next ignores a click on a hash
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
        const [path, id] = href.split("#");
        if (
          id &&
          window.location.pathname === path &&
          window.location.hash === `#${id}`
        ) {
          document.getElementById(id)?.scrollIntoView();
        }
      }}
    />
  );
}
