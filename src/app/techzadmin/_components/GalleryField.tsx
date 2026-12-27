"use client";

import { useRef, useState } from "react";
import { useUploading } from "./AdminForm";
import { shrinkImage, uploadFile } from "./upload";

/**
 * Multi-image uploader for a project gallery. Shrinks each picture in the
 * browser, uploads it to Supabase, and submits the resulting URLs as a JSON array in a hidden input.
 */
export function GalleryField({
  label,
  name,
  defaultValue = [],
  folder = "projects",
  max = 4,
}: {
  label: string;
  name: string;
  defaultValue?: string[];
  folder?: string;
  max?: number;
}) {
  const [urls, setUrls] = useState<string[]>(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useUploading(busy);

  async function addFiles(files: File[]) {
    setBusy(true);
    setError("");
    try {
      const remaining = max - urls.length;
      const picked = files.slice(0, Math.max(0, remaining));
      // Added one by one, so a failure keeps the pictures before it.
      for (const f of picked) {
        const url = await uploadFile(await shrinkImage(f, 1600), f.name, folder);
        setUrls((u) => [...u, url].slice(0, max));
      }
      if (files.length > picked.length)
        setError(`Only ${max} pictures fit here, so the rest were left out.`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const full = urls.length >= max;

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        <span className="ml-2 text-xs font-normal text-faint">
          {urls.length}/{max}
        </span>
      </span>

      <div className="flex flex-wrap gap-3">
        {urls.map((u, i) => (
          <div
            key={u + i}
            className="relative h-24 w-32 overflow-hidden rounded-lg border border-slate-200 bg-surface"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => setUrls((arr) => arr.filter((_, j) => j !== i))}
              aria-label={`Remove picture ${i + 1}`}
              className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-slate-900/80 text-white transition-transform hover:scale-110"
            >
              ×
            </button>
          </div>
        ))}

        {!full && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="grid h-24 w-32 place-items-center rounded-lg border border-dashed border-slate-400 text-center text-xs text-muted transition-colors hover:border-accent/50"
          >
            {busy ? (
              <span className="flex items-center gap-2 text-muted">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
              </span>
            ) : (
              <span>
                <b className="text-accent">+ Add</b>
                <br />
                image
              </span>
            )}
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) addFiles(Array.from(e.target.files));
          e.target.value = "";
        }}
      />

      {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}

      <input type="hidden" name={name} value={JSON.stringify(urls)} />
    </div>
  );
}
