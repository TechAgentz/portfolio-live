import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { passwordVersion } from "./password";
import { prisma } from "./prisma";

/** The signed-in admin, or null. Checked against the database each request. */
export const currentAdmin = cache(async () => {
  const session = await getServerSession(authOptions);
  const claim = session?.user as { id?: string; v?: string } | undefined;
  if (!claim?.id || !claim.v) return null;
  const user = await prisma.user.findUnique({ where: { id: claim.id } });
  if (!user || passwordVersion(user.passwordHash) !== claim.v) return null;
  return user;
});

/**
 * Sends anyone who isn't signed in to the login page. Call it first in every
 * admin page, before reading data. The check in the layout isn't enough: pages
 * render alongside it, and their content is sent along with its redirect.
 */
export const requireSignIn = cache(async () => {
  const user = await currentAdmin();
  if (!user) redirect("/techzadmin/login");
  return user;
});
