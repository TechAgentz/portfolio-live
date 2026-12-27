"use client";

import { useFormState, useReady } from "./AdminForm";

export function SubmitButton({ children = "Save" }: { children?: React.ReactNode }) {
  const { pending, uploading } = useFormState();
  const ready = useReady();
  return (
    <button
      type="submit"
      disabled={!ready || pending || uploading}
      className="btn btn-accent disabled:opacity-60"
    >
      {pending || uploading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          {pending ? "Saving…" : "Waiting for upload…"}
        </>
      ) : (
        children
      )}
    </button>
  );
}
