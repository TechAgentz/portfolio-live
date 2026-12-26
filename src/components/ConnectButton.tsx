"use client";

import type { ReactNode } from "react";

export const CONNECT_DIALOG = "connect-dialog";

let returnTo: HTMLElement | null = null;

/** Opens the contact form; focus goes back to `trigger` when it closes. */
export function openContact(trigger: HTMLElement | null) {
  const dialog = document.getElementById(
    CONNECT_DIALOG,
  ) as HTMLDialogElement | null;
  if (!dialog || dialog.open) return;
  returnTo = trigger;
  dialog.showModal();
  document.getElementById("name")?.focus();
}

// Safari doesn't focus clicked buttons, so focus is returned explicitly.
export function returnFocus() {
  returnTo?.focus({ preventScroll: true });
  returnTo = null;
}

/** Any "Let's connect" or "Contact Us" button, on any page. */
export default function ConnectButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(e) => openContact(e.currentTarget)}
      className={className}
    >
      {children}
    </button>
  );
}
