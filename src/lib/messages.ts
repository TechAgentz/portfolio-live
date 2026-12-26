import "server-only";
import { cache } from "react";
import { prisma } from "./prisma";

/** Unread contact messages, or null if they can't be read. */
export const countUnread = cache(async () => {
  try {
    return await prisma.message.count({ where: { read: false } });
  } catch (err) {
    console.error("[messages] Couldn't count:", err);
    return null;
  }
});
