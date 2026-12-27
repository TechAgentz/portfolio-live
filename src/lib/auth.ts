import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { passwordVersion } from "./password";

const WINDOW = 15 * 60 * 1000;
const MAX_FAILS = 10;
/** Recent wrong passwords by IP address. In memory only, never stored. */
const fails = new Map<string, number[]>();

function recentFails(ip: string) {
  const since = Date.now() - WINDOW;
  if (fails.size > 5000) {
    for (const [key, times] of fails) {
      if (times[times.length - 1] < since) fails.delete(key);
    }
  }
  return (fails.get(ip) ?? []).filter((t) => t >= since);
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/techzadmin/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) return null;
        // Vercel sets x-real-ip itself, so a visitor can't fake it.
        const ip = String(req.headers?.["x-real-ip"] ?? "unknown");
        const before = recentFails(ip);
        if (before.length >= MAX_FAILS) throw new Error("TooManyTries");
        // Counted before the slow check, so parallel guesses count too.
        fails.set(ip, [...before, Date.now()]);
        const user = await prisma.user
          .findUnique({ where: { email: credentials.email.toLowerCase().trim() } })
          .catch((err) => {
            fails.set(ip, before); // the database's fault, not a wrong password
            console.error(err);
            // The visitor sees this text, so no database details in it.
            throw new Error("Unavailable");
          });
        if (!user) return null;
        const ok = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!ok) return null;
        fails.delete(ip);
        return {
          id: user.id,
          email: user.email,
          name: user.name ?? user.email,
          role: user.role,
          v: passwordVersion(user.passwordHash),
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as { id: string }).id;
        token.role = (user as { role?: string }).role ?? "admin";
        token.v = (user as { v?: string }).v;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string;
        (session.user as { role?: string }).role = token.role as string;
        (session.user as { v?: string }).v = token.v as string | undefined;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
