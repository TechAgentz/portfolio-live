"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { LogoIcon } from "@/components/Logo";
import { useReady } from "../_components/AdminForm";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const ready = useReady();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    let problem: string | null | undefined;
    try {
      const res = await signIn("credentials", {
        email: String(fd.get("email")),
        password: String(fd.get("password")),
        redirect: false,
      });
      problem = res ? res.error : "Offline";
    } catch {
      problem = "Offline";
    }
    if (problem) {
      setLoading(false);
      setError(
        problem === "CredentialsSignin"
          ? "That email or password isn't right."
          : problem === "TooManyTries"
            ? "Too many tries. Wait 15 minutes, then try again."
            : "Couldn't sign in right now. Check your internet and try again.",
      );
      return;
    }
    // A full load, so nothing from before signing in is reused.
    window.location.assign("/techzadmin");
  }

  return (
    <div className="theme-light grid min-h-screen place-items-center bg-background px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-2.5">
          <LogoIcon className="h-10 w-10" />
          <div>
            <div className="font-display text-lg font-bold tracking-tight">
              TechAgentz
            </div>
            <div className="text-xs text-faint">Admin panel</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h1 className="font-display text-xl font-bold">Sign in</h1>
          <p className="mt-1 text-sm text-muted">
            Use your admin email and password.
          </p>

          <Suspense fallback={null}>
            <PasswordChanged />
          </Suspense>

          <form method="post" onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="username"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition-all focus:border-accent focus:ring-4 focus:ring-[var(--ring)]"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Password</span>
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition-all focus:border-accent focus:ring-4 focus:ring-[var(--ring)]"
              />
            </label>

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!ready || loading}
              className="btn btn-accent w-full disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-faint">
          Protected area · TechAgentz © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}

function PasswordChanged() {
  if (!useSearchParams().has("changed")) return null;
  return (
    <p className="mt-4 rounded-lg bg-accent-soft px-3 py-2 text-sm">
      Your password was changed. Sign in with the new one.
    </p>
  );
}
