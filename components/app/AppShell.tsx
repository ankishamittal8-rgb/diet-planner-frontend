"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import MedicalDisclaimer from "@/components/app/MedicalDisclaimer";
import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch } from "@/lib/api";

const NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/plan", label: "My plan" },
  { href: "/check-in", label: "Check-in" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/profile", label: "Profile" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout, token } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [streak, setStreak] = useState<number | null>(null);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    apiFetch<{ current_streak: number }>("/me/streak", { token })
      .then(({ data }) => {
        if (!cancelled) setStreak(data.current_streak);
      })
      .catch(() => {
        if (!cancelled) setStreak(null);
      });
    return () => {
      cancelled = true;
    };
  }, [token, pathname]);

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-col gap-1 p-4 lg:p-0">
      {NAV.map((item) => {
        const active =
          pathname === item.href || pathname?.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`min-h-11 rounded-xl px-4 py-3 text-sm font-medium transition lg:py-2.5 ${
              active
                ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
                : "text-stone-600 hover:bg-stone-100"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col bg-stone-50/80 lg:flex-row">
      <aside className="hidden w-64 shrink-0 border-r border-stone-200/80 bg-white/90 backdrop-blur-sm lg:block">
        <div className="flex h-16 items-center border-b border-stone-100 px-6">
          <Link
            href="/dashboard"
            className="text-lg font-semibold tracking-tight text-stone-900"
          >
            Smart Diet
          </Link>
        </div>
        <div className="p-4">
          <NavLinks />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-stone-200/80 bg-white/90 px-4 backdrop-blur supports-[backdrop-filter]:bg-white/80 lg:hidden">
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-700"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <Link href="/dashboard" className="font-semibold text-gray-900">
            Smart Diet
          </Link>
          <div className="flex min-h-11 items-center rounded-full bg-emerald-600 px-3.5 text-sm font-semibold text-white shadow-sm">
            {streak ?? "—"} 🔥
          </div>
        </header>

        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-stone-200/80 bg-white/90 px-8 backdrop-blur-sm lg:flex">
          <p className="text-sm text-stone-600">
            Hi,{" "}
            <span className="font-semibold text-stone-900">
              {user?.display_name?.split(" ")[0] || "there"}
            </span>
          </p>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20">
              {streak ?? "—"} day streak
            </span>
            <button
              type="button"
              onClick={logout}
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Log out
            </button>
          </div>
        </header>

        {mobileOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/30"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute inset-y-0 left-0 flex w-[min(100%,20rem)] flex-col bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-gray-100 p-4">
                <p className="text-lg font-semibold text-gray-900">Menu</p>
                <button
                  type="button"
                  className="min-h-11 min-w-11 rounded-lg text-gray-500 hover:bg-gray-50"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>
              <NavLinks onNavigate={() => setMobileOpen(false)} />
              <div className="mt-auto border-t border-gray-100 p-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    logout();
                  }}
                  className="w-full min-h-11 rounded-lg text-left text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Log out
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
          <div className="mt-12 pb-4">
            <MedicalDisclaimer compact />
          </div>
        </main>

        <nav className="sticky bottom-0 z-30 flex justify-around border-t border-gray-200 bg-white/95 py-2 backdrop-blur supports-[backdrop-filter]:bg-white/80 lg:hidden">
          <Link
            href="/dashboard"
            className={`flex min-h-12 min-w-[4.5rem] flex-col items-center justify-center text-xs font-medium ${
              pathname === "/dashboard" ? "text-emerald-700" : "text-gray-600"
            }`}
          >
            Home
          </Link>
          <Link
            href="/check-in"
            className={`flex min-h-12 min-w-[4.5rem] flex-col items-center justify-center text-xs font-medium ${
              pathname === "/check-in" ? "text-emerald-700" : "text-gray-600"
            }`}
          >
            Check-in
          </Link>
          <Link
            href="/plan"
            className={`flex min-h-12 min-w-[4.5rem] flex-col items-center justify-center text-xs font-medium ${
              pathname === "/plan" ? "text-emerald-700" : "text-gray-600"
            }`}
          >
            Plan
          </Link>
        </nav>
      </div>
    </div>
  );
}
