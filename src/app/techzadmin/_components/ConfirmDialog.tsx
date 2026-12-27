"use client";

import { useEffect, useId, useRef } from "react";

/** Asks before deleting. A native dialog, so the page behind can't be used. */
export function ConfirmDialog({
  open,
  title,
  message,
  pending = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  pending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      role="alertdialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-message`}
      onCancel={(e) => {
        e.preventDefault(); // `open` decides, so the two never disagree
        if (!pending) onCancel();
      }}
      onClick={(e) => e.target === ref.current && !pending && onCancel()}
      className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-xl bg-white p-0 text-foreground backdrop:bg-foreground/60"
    >
      <div className="p-6">
        <h2 id={`${id}-title`} className="text-lg font-semibold">
          {title}
        </h2>
        <p id={`${id}-message`} className="mt-2 text-sm text-muted [overflow-wrap:anywhere]">
          {message}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onCancel} disabled={pending} className="btn btn-ghost">
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className="btn bg-red-700 text-white hover:bg-red-800 disabled:opacity-60"
          >
            {pending ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
