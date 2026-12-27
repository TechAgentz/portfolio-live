import Link from "next/link";
import type { ReactNode } from "react";
import { DeleteButton } from "./DeleteButton";

export function AdminList({
  children,
  empty,
  emptyNote,
}: {
  children: ReactNode;
  empty?: boolean;
  /** What visitors see while the list is empty. */
  emptyNote?: string;
}) {
  if (empty) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-muted">
        Nothing here yet. Click <b>Add new</b> to create the first item.
        {emptyNote && <span className="mt-1 block">{emptyNote}</span>}
      </div>
    );
  }
  return <div className="space-y-2">{children}</div>;
}

export function AdminRow({
  id,
  title,
  meta,
  badge,
  viewHref,
  editHref,
  deleteAction,
  thumb,
}: {
  id: string;
  title: string;
  meta?: string;
  /** A short note next to the title, e.g. "Draft". */
  badge?: string;
  /** Where visitors see this item. */
  viewHref?: string;
  editHref: string;
  deleteAction: (fd: FormData) => Promise<void> | void;
  thumb?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-colors hover:border-accent/40">
      {thumb}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-semibold">{title}</span>
          {badge && (
            <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-900">
              {badge}
            </span>
          )}
        </div>
        {meta && <div className="truncate text-xs text-faint">{meta}</div>}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {viewHref && (
          <a
            href={viewHref}
            target="_blank"
            aria-label={`View ${title} on your site`}
            className="hidden px-2 py-2 text-sm font-medium text-muted transition-colors hover:text-accent sm:block"
          >
            View
          </a>
        )}
        <Link
          href={editHref}
          aria-label={`Edit ${title}`}
          className="px-2 py-2 text-sm font-medium text-accent transition-colors hover:text-accent-dim"
        >
          Edit
        </Link>
        <DeleteButton id={id} action={deleteAction} name={title} />
      </div>
    </div>
  );
}
