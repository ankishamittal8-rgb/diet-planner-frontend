"use client";

import Link from "next/link";

import { useAuth } from "@/components/providers/AuthProvider";
import Logo from "./logo";

export default function Header() {
  const { token, loading } = useAuth();
  const authed = Boolean(token);

  return (
    <header className="fixed top-0 z-30 w-full border-b border-stone-200/80 bg-white/95 pt-2 shadow-sm shadow-stone-900/5 backdrop-blur-md md:pt-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-2 flex h-14 items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white px-3 shadow-sm sm:gap-3">
          <div className="flex min-w-0 flex-1 items-center">
            <Logo />
          </div>

          <ul className="flex flex-shrink-0 flex-wrap items-center justify-end gap-1.5 sm:gap-2">
            {!loading && authed ? (
              <>
                <li>
                  <Link
                    href="/dashboard"
                    className="btn-sm bg-emerald-600 text-white shadow-sm shadow-emerald-600/20 hover:bg-emerald-700"
                  >
                    Dashboard
                  </Link>
                </li>
                <li className="hidden sm:block">
                  <Link
                    href="/plan"
                    className="btn-sm border border-stone-200 bg-white text-stone-800 shadow-sm hover:bg-stone-50"
                  >
                    My plan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/check-in"
                    className="btn-sm border border-stone-200 bg-white text-stone-800 shadow-sm hover:bg-stone-50"
                  >
                    Check-in
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/signin"
                    className="btn-sm border border-stone-200 bg-white text-stone-800 shadow-sm hover:bg-stone-50"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    className="btn-sm bg-emerald-600 text-white shadow-sm shadow-emerald-600/15 hover:bg-emerald-700"
                  >
                    Get started
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
}
