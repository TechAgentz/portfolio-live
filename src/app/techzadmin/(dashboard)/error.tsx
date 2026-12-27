"use client";

import { useEffect } from "react";

/** Shown in place of a page that couldn't load. The menu stays usable. */
export default function AdminError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  /** Loads the page again; `reset` alone would show the same failure. */
  unstable_retry: () => void;
}) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="rounded-xl border border-border bg-white p-6">
      <h1 className="text-xl font-semibold">This page couldn&apos;t load</h1>
      <p className="mt-2 text-sm text-muted">
        Your content is safe. The database may be waking up or busy, so wait a
        moment and try again.
      </p>
      <button type="button" onClick={() => unstable_retry()} className="btn btn-accent mt-5">
        Try again
      </button>
    </div>
  );
}
