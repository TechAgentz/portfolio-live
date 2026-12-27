"use client";

import { signOut } from "next-auth/react";

export function SignOut() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/techzadmin/login" })}
      type="button"
      className="flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm font-medium text-white/90 transition-colors hover:bg-white/10 lg:min-h-9"
    >
      Sign out
    </button>
  );
}
