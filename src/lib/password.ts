import "server-only";
import { createHash } from "node:crypto";

export const MIN_PASSWORD = 12;

/** Changes with the password, so a new password signs out every other device. */
export const passwordVersion = (hash: string) =>
  createHash("sha256").update(hash).digest("hex").slice(0, 16);
