import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";

/**
 * Sends anyone who isn't signed in to the login page. Call it first in every
 * admin page, before reading data. The check in the layout isn't enough: pages
 * render alongside it, and their content is sent along with its redirect.
 */
export const requireSignIn = cache(async () => {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/techzadmin/login");
  return session;
});
