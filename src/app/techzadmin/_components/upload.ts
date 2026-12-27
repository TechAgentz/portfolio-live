/** Vercel refuses requests over 4.5 MB, so larger files skip our server. */
const THROUGH_SERVER = 4 * 1024 * 1024;

const TYPE_BY_NAME: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  mov: "video/quicktime",
  mp4: "video/mp4",
  webm: "video/webm",
};

async function post(body: BodyInit, headers?: HeadersInit) {
  const res = await fetch("/api/admin/upload", { method: "POST", body, headers });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || "Upload failed. Please try again.");
  return data as { url: string; uploadUrl?: string };
}

/** Uploads a file and returns its public link. */
export async function uploadFile(file: Blob, name: string, folder: string) {
  // A recorded video's type has extra details after a ";", which storage refuses.
  // Some computers don't say what type a document is, so then go by its name.
  const type = file.type.split(";")[0] || TYPE_BY_NAME[name.split(".").pop()?.toLowerCase() ?? ""] || "";
  try {
    if (file.size <= THROUGH_SERVER) {
      const fd = new FormData();
      fd.append("file", new File([file], name, { type }));
      fd.append("folder", folder);
      return (await post(fd)).url;
    }
    const { url, uploadUrl } = await post(
      JSON.stringify({ type, size: file.size, folder }),
      { "Content-Type": "application/json" },
    );
    const sent = await fetch(uploadUrl!, {
      method: "PUT",
      headers: { "Content-Type": type },
      body: file,
    });
    if (!sent.ok) throw new Error("Upload failed. Please try again.");
    return url;
  } catch (err) {
    // What browsers throw when the connection drops.
    if (err instanceof TypeError)
      throw new Error("Upload stopped. Check your internet and try again.");
    throw err;
  }
}

/** Shrinks a picture and saves it as WebP. SVGs and GIFs are left as they are. */
export async function shrinkImage(file: File, maxDim: number): Promise<Blob> {
  if (file.type === "image/svg+xml" || file.type === "image/gif") return file;
  const src = URL.createObjectURL(file);
  try {
    const img = new window.Image();
    img.src = src;
    await img.decode();
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((res) =>
      canvas.toBlob(res, "image/webp", 0.8),
    );
    const usable = /^image\/(png|jpeg|webp)$/.test(file.type);
    // Keep the original if it's already smaller, unless the web can't show it.
    return blob && (blob.size < file.size || !usable) ? blob : file;
  } catch {
    return file;
  } finally {
    URL.revokeObjectURL(src);
  }
}
