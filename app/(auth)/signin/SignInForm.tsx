"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import AuthCard from "@/components/auth/AuthCard";
import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch, type UserMe } from "@/lib/api";
import { field, fieldLabel, primaryBtnBlock } from "@/lib/auth-ui";

type LoginResponse = {
  access_token: string;
  user: { id: string; email: string; display_name: string };
};

export default function SignInForm() {
  const router = useRouter();
  const { setSession, refreshMe } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const { data } = await apiFetch<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        token: null,
      });
      const { data: me } = await apiFetch<UserMe>("/me", {
        token: data.access_token,
      });
      setSession(data.access_token, me);
      await refreshMe();
      if (!me.onboarding_completed) router.replace("/onboarding");
      else router.replace("/dashboard");
    } catch (err: unknown) {
      const ex = err as { error?: string };
      setError(ex.error || "Could not sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard>
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
        Welcome back
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
        Sign in
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        Use the email and password you registered with.
      </p>

      {error ? (
        <div
          className="mt-6 rounded-2xl border border-red-200/80 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      ) : null}

      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <div>
          <label className={fieldLabel} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className={field}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className={field}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={submitting} className={primaryBtnBlock}>
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-stone-600">
        New here?{" "}
        <Link
          className="font-semibold text-emerald-700 hover:text-emerald-800"
          href="/signup"
        >
          Create an account
        </Link>
      </p>
    </AuthCard>
  );
}
