import { currentAdmin } from "@/lib/session";
import {
  ALLOWED,
  ALLOWED_VIDEO,
  ALLOWED_DOC,
  MAX_IMAGE_BYTES,
  MAX_VIDEO_BYTES,
  MAX_DOC_BYTES,
  signedUpload,
  uploadToStorage,
  uploadsConfigured,
} from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const json = (body: unknown, status = 200) => Response.json(body, { status });

/** Why a file can't be uploaded, or null if it can. */
function problem(type: string, size: number) {
  if (!ALLOWED.includes(type))
    return json({ error: "This type of file can't be used here." }, 415);
  const limit = ALLOWED_VIDEO.includes(type)
    ? MAX_VIDEO_BYTES
    : ALLOWED_DOC.includes(type)
      ? MAX_DOC_BYTES
      : MAX_IMAGE_BYTES;
  if (!(size > 0)) return json({ error: "This file is empty." }, 400);
  if (size > limit)
    return json(
      { error: `This file is too large. The limit is ${limit / 1024 / 1024} MB.` },
      413
    );
  return null;
}

/**
 * Small files are sent here as a form. For a large one the browser sends just
 * its type and size as JSON, and gets a link to upload it straight to storage.
 */
export async function POST(req: Request) {
  try {
    if (!(await currentAdmin()))
      return json(
        { error: "You've been signed out. Sign in again in a new tab, then try again." },
        401
      );
    if (!uploadsConfigured())
      return json(
        { error: "Uploads aren't set up: SUPABASE_SERVICE_ROLE_KEY is missing in Vercel." },
        501
      );

    if (req.headers.get("content-type")?.startsWith("application/json")) {
      const body = await req.json().catch(() => null);
      const type = String(body?.type ?? "");
      return (
        problem(type, Number(body?.size)) ??
        json(await signedUpload(type, String(body?.folder ?? "")))
      );
    }

    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    if (!(file instanceof File)) return json({ error: "No file was sent." }, 400);
    return (
      problem(file.type, file.size) ??
      json({
        url: await uploadToStorage(
          Buffer.from(await file.arrayBuffer()),
          file.type,
          String(form?.get("folder") ?? "")
        ),
      })
    );
  } catch (err) {
    console.error("[upload] Failed:", err);
    return json({ error: "Upload failed. Please try again." }, 502);
  }
}
