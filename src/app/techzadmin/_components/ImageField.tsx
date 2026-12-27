"use client";

import { useRef, useState } from "react";
import { useUploading } from "./AdminForm";
import { shrinkImage, uploadFile } from "./upload";

export function ImageField({
  label,
  name,
  defaultValue = "",
  folder = "misc",
  required,
  aspect = "aspect-video",
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  folder?: string;
  required?: boolean;
  aspect?: string;
  hint?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  useUploading(busy);

  // avatars/team are small; covers larger
  const maxDim = folder === "team" || folder === "avatars" ? 640 : 1600;

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      setUrl(await uploadFile(await shrinkImage(file, maxDim), file.name, folder));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>

      <div className="flex flex-col gap-3 sm:flex-row">
        {/* Preview */}
        <div
          className={`relative ${aspect} w-full shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-surface sm:w-40`}
        >
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center text-xs text-faint">
              No image
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex-1">
          <button
            type="button"
            aria-label={`${url ? "Replace" : "Upload"} ${label.toLowerCase()}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const f = e.dataTransfer.files?.[0];
              if (f && !busy) upload(f);
            }}
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className={`grid w-full cursor-pointer place-items-center rounded-lg border border-dashed px-4 py-4 text-center text-sm transition-colors ${
              dragOver ? "border-accent bg-accent-soft" : "border-slate-400 hover:border-accent"
            }`}
          >
            {busy ? (
              <span className="flex items-center gap-2 text-muted">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
                Uploading…
              </span>
            ) : (
              <span className="text-muted">
                <b className="text-accent">{url ? "Replace" : "Click to upload"}</b>{" "}or drag &amp; drop
                <br />
                <span className="text-xs text-faint">PNG, JPG, WebP or GIF</span>
              </span>
            )}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = ""; // so the same file can be picked again
            }}
          />

          {url && !busy && (
            <div className="mt-2 flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                Picture ready
              </span>
              <button
                type="button"
                onClick={() => setUrl("")}
                className="font-medium text-red-600 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          )}
          {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
          {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
      </div>

      {/* The actual submitted value */}
      <input type="hidden" name={name} value={url} />
    </div>
  );
}
