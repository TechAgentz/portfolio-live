"use client";

import AdminError from "./(dashboard)/error";

/** For when even the menu can't load, such as while the database is down. */
export default function Error(props: React.ComponentProps<typeof AdminError>) {
  return (
    <main className="theme-light grid min-h-screen place-items-center bg-background p-5">
      <AdminError {...props} />
    </main>
  );
}
