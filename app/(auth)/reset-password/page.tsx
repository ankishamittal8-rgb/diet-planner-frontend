import type { Metadata } from "next";
import Link from "next/link";

import AuthCard from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Password help — Smart Diet Planner",
  description: "Password recovery information for Smart Diet Planner.",
};

export default function ResetPasswordPage() {
  return (
    <AuthCard>
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
        Password
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
        Reset isn&apos;t wired yet
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-stone-600">
        Email-based password reset is not enabled in this build. If you&apos;re locked out,
        create a new account with a different email, or ask whoever hosts your app to reset your
        password in the database.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/signin"
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-2xl border border-stone-200 bg-white text-center text-sm font-semibold text-stone-800 shadow-sm hover:bg-stone-50"
        >
          Back to sign in
        </Link>
        <Link
          href="/signup"
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-2xl bg-linear-to-r from-emerald-600 to-teal-600 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-600/20"
        >
          New account
        </Link>
      </div>
    </AuthCard>
  );
}
