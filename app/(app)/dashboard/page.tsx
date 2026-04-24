"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";

import { friendlyDateFromIso } from "@/lib/date-fmt";
import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch } from "@/lib/api";

type DashboardData = {
  today: string;
  current_streak: number;
  week_progress_pct: number;
  today_checkin: {
    date: string;
    status: string;
    reason_code?: string;
    mood?: number;
  } | null;
  quote: { quote: string; context_line: string };
  has_plan_this_week: boolean;
  goal: string;
};

function WeekRing({ pct }: { pct: number }) {
  const gid = useId().replace(/:/g, "");
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative mx-auto size-36 shrink-0">
      <svg className="-rotate-90 size-36" viewBox="0 0 120 120" aria-hidden>
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          className="text-emerald-100"
        />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={`url(#dashRing-${gid})`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
        <defs>
          <linearGradient id={`dashRing-${gid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold tracking-tight text-gray-900">{pct}%</span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
          week
        </span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { token, user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    setLoading(true);
    apiFetch<DashboardData>("/dashboard/", { token })
      .then(({ data: d }) => {
        if (!cancelled) {
          setData(d);
          setError(null);
        }
      })
      .catch((e: { error?: string }) => {
        if (!cancelled) setError(e.error || "Could not load dashboard.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const friendlyToday = useMemo(
    () => (data ? friendlyDateFromIso(data.today) : ""),
    [data]
  );

  const checkinLabel = useMemo(() => {
    if (!data?.today_checkin) return null;
    const s = data.today_checkin.status;
    if (s === "completed") return "You logged a strong day";
    if (s === "partial") return "Partial day — still counts as showing up";
    return "Tough day — tomorrow is a fresh page";
  }, [data]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <div className="size-12 animate-spin rounded-full border-[3px] border-emerald-200 border-t-emerald-600" />
        <p className="text-sm text-gray-500">Loading your space…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-red-50 px-5 py-4 text-center text-red-800">
        <p className="font-medium">Something went wrong</p>
        <p className="mt-1 text-sm opacity-90">{error}</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-10 pb-6">
      {/* Hero — warm, consumer app feel */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-600 via-teal-600 to-cyan-700 px-6 py-10 text-white shadow-lg shadow-emerald-900/10 sm:px-10 sm:py-12">
        <div
          className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-white/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 size-48 rounded-full bg-black/10 blur-2xl"
          aria-hidden
        />
        <p className="relative text-sm font-medium text-emerald-100/90">
          {friendlyToday}
        </p>
        <h1 className="relative mt-2 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Hey {user?.display_name?.split(" ")[0] || "there"} — how&apos;s your rhythm?
        </h1>
        {user?.goal ? (
          <p className="relative mt-4 inline-flex max-w-lg rounded-full bg-white/15 px-4 py-1.5 text-sm text-emerald-50 backdrop-blur-sm">
            {user.goal.length > 72 ? `${user.goal.slice(0, 72)}…` : user.goal}
          </p>
        ) : null}

        {!user?.onboarding_completed ? (
          <div className="relative mt-8 rounded-2xl bg-white/95 p-4 text-gray-900 shadow-md sm:inline-block sm:max-w-md">
            <p className="font-semibold">Almost there</p>
            <p className="mt-1 text-sm text-gray-600">
              Tell us a bit about you so we can personalize your week.
            </p>
            <Link
              href="/onboarding"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Continue setup
            </Link>
          </div>
        ) : (
          <div className="relative mt-8 flex flex-wrap gap-3">
            <Link
              href="/check-in"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-6 text-sm font-semibold text-emerald-800 shadow-md transition hover:bg-emerald-50"
            >
              {data.today_checkin ? "Update check-in" : "Log today"}
            </Link>
            <Link
              href="/plan"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              See my plan
            </Link>
          </div>
        )}
      </section>

      {user?.onboarding_completed ? (
        <>
          <section className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:col-span-5">
              <div className="absolute right-0 top-0 size-32 translate-x-8 -translate-y-8 rounded-full bg-amber-100/80 blur-2xl" />
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700/90">
                Streak
              </p>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-5xl font-bold tabular-nums tracking-tight text-gray-900 sm:text-6xl">
                  {data.current_streak}
                </span>
                <span className="mb-2 text-lg font-medium text-gray-400">days</span>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-600">
                Each completed day you log keeps the chain glowing. Miss one? You
                can always start a new run.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:flex-row sm:items-center lg:col-span-7">
              <div className="flex flex-1 flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-8">
                <WeekRing pct={data.week_progress_pct} />
                <div className="text-center sm:text-left">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    This week
                  </p>
                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    {data.week_progress_pct === 100
                      ? "You crushed the week on paper"
                      : data.week_progress_pct >= 50
                        ? "Nice momentum — keep stacking wins"
                        : "Plenty of room — small wins add up"}
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    Based on days you marked as fully on-plan.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {data.today_checkin ? (
            <div className="rounded-2xl border border-emerald-100/80 bg-emerald-50/40 px-5 py-4 text-sm text-emerald-950">
              <span className="font-semibold">Today · </span>
              {checkinLabel}
            </div>
          ) : null}

          <section className="rounded-3xl bg-gray-900 px-6 py-8 text-gray-100 shadow-xl sm:px-8 sm:py-10">
            <p
              className="mb-2 font-serif text-5xl leading-none text-emerald-400/90"
              aria-hidden
            >
              &ldquo;
            </p>
            <p className="text-lg font-medium leading-snug text-white sm:text-xl">
              {data.quote.quote}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              {data.quote.context_line}
            </p>
          </section>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/leaderboard"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gray-100 px-6 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
            >
              See who&apos;s on fire
              <span className="transition group-hover:translate-x-0.5">→</span>
            </Link>
            {!data.has_plan_this_week ? (
              <p className="text-center text-sm text-gray-500 sm:text-right">
                No plan for your current 7 day window yet. Open{" "}
                <Link href="/plan" className="font-semibold text-emerald-700 underline-offset-2 hover:underline">
                  My plan
                </Link>{" "}
                to make one, or finish onboarding if you have not.
              </p>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
