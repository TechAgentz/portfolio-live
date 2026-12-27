import "server-only";
import { randomUUID } from "node:crypto";

const SUPABASE_URL =
  process.env.SUPABASE_URL ?? "https://bznwnfglwvktivjvfnbj.supabase.co";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET = "media";

export const ALLOWED_IMAGE = [
  "image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif", "image/svg+xml",
];
export const ALLOWED_VIDEO = [
  "video/webm", "video/mp4", "video/quicktime",
];
export const ALLOWED_DOC = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const ALLOWED = [...ALLOWED_IMAGE, ...ALLOWED_VIDEO, ...ALLOWED_DOC];

// Per-type upload ceilings enforced in the API route.
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8MB
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50MB (videos are compressed client-side)
export const MAX_DOC_BYTES = 20 * 1024 * 1024; // 20MB (catalogs/brochures)
// Bucket-level limit must be the largest of the three.
export const MAX_BYTES = MAX_VIDEO_BYTES;

export function uploadsConfigured() {
  return !!SERVICE_KEY;
}

let bucketReady = false;
async function ensureBucket() {
  if (bucketReady) return;
  const headers = {
    apikey: SERVICE_KEY as string,
    Authorization: `Bearer ${SERVICE_KEY}`,
    "Content-Type": "application/json",
  };
  const config = {
    public: true,
    file_size_limit: MAX_BYTES,
    allowed_mime_types: ALLOWED,
  };
  // Create if missing…
  await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
    method: "POST",
    headers,
    body: JSON.stringify({ id: BUCKET, name: BUCKET, ...config }),
  }).catch(() => {});
  // …and update config so an already-existing bucket allows videos + the
  // larger size limit (create is a no-op once the bucket exists).
  await fetch(`${SUPABASE_URL}/storage/v1/bucket/${BUCKET}`, {
    method: "PUT",
    headers,
    body: JSON.stringify(config),
  }).catch(() => {});
  bucketReady = true;
}

const EXT: Record<string, string> = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "video/webm": "webm",
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

const auth = () => ({
  apikey: SERVICE_KEY as string,
  Authorization: `Bearer ${SERVICE_KEY}`,
});

const publicUrl = (path: string) =>
  `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;

async function newPath(contentType: string, folder: string) {
  if (!SERVICE_KEY) throw new Error("SUPABASE_SERVICE_ROLE_KEY not set");
  await ensureBucket();
  const safeFolder = folder.replace(/[^a-z0-9_-]/gi, "") || "misc";
  return `${safeFolder}/${randomUUID()}.${EXT[contentType] ?? "bin"}`;
}

async function failed(res: Response) {
  const detail = await res.text().catch(() => "");
  return new Error(`Storage refused the upload (${res.status}) ${detail}`);
}

/**
 * Uploads a file to Supabase Storage and returns its public URL. Pictures are
 * already shrunk in the browser by the time they get here.
 */
export async function uploadToStorage(
  input: Buffer | Uint8Array,
  contentType: string,
  folder: string
): Promise<string> {
  const path = await newPath(contentType, folder);
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: { ...auth(), "Content-Type": contentType, "x-upsert": "true" },
    body: new Uint8Array(input),
  });
  if (!res.ok) throw await failed(res);
  return publicUrl(path);
}

/**
 * A one-time link the browser can upload one file to. For files too large to
 * pass through our own server; the storage bucket enforces type and size.
 */
export async function signedUpload(contentType: string, folder: string) {
  const path = await newPath(contentType, folder);
  const res = await fetch(
    `${SUPABASE_URL}/storage/v1/object/upload/sign/${BUCKET}/${path}`,
    {
      method: "POST",
      headers: { ...auth(), "Content-Type": "application/json" },
      body: "{}",
    }
  );
  if (!res.ok) throw await failed(res);
  const { url } = (await res.json()) as { url: string };
  return { url: publicUrl(path), uploadUrl: `${SUPABASE_URL}/storage/v1${url}` };
}
