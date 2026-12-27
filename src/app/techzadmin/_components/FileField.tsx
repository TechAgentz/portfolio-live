"use client";

import { useRef, useState } from "react";
import { useUploading } from "./AdminForm";
import { uploadFile } from "./upload";

function humanSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Uploads a single PDF/Word document (catalog, brochure, spec sheet) and
 * fills a hidden `name` field with the resulting public URL, plus a
 * companion `${name}Size` hidden field with a human-readable file size.
 */
export function FileField({
  label,
  name,
  defaultValue = "",
  defaultSize = "",
  folder = "resources",
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  defaultSize?: string;
  folder?: string;
  required?: boolean;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [size, setSize] = useState(defaultSize);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useUploading(busy);

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      setUrl(await uploadFile(file, file.name, folder));
      setSize(humanSize(file.size));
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
        <span className="ml-2 text-xs font-normal text-faint">up to 20 MB</span>
      </span>

      {url && !busy && (
        <div className="mb-2 flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-surface px-3 py-2 text-sm">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate font-medium text-accent hover:underline"
          >
            View the current file
          </a>
          {size && <span className="shrink-0 text-xs text-faint">{size}</span>}
        </div>
      )}

      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        className={`grid w-full cursor-pointer place-items-center rounded-lg border border-dashed px-4 py-4 text-center text-sm transition-colors ${
          busy ? "border-accent bg-accent-soft" : "border-slate-400 hover:border-accent"
        }`}
      >
        {busy ? (
          <span className="flex items-center gap-2 text-muted">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
            Uploading…
          </span>
        ) : (
          <span className="text-muted">
            <b className="text-accent">{url ? "Replace file" : "Click to upload"}</b>
            <br />
            <span className="text-xs text-faint">PDF or Word</span>
          </span>
        )}
      </button>

      {url && !busy && (
        <button
          type="button"
          onClick={() => {
            setUrl("");
            setSize("");
          }}
          className="mt-2 text-xs font-medium text-red-600 hover:text-red-700"
        >
          Remove file
        </button>
      )}
      {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
          e.target.value = "";
        }}
      />

      <input type="hidden" name={name} value={url} />
      <input type="hidden" name={`${name}Size`} value={size} />
    </div>
  );
}
