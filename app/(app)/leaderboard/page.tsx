"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch } from "@/lib/api";

type Row = { user_id: string; display_name: string; current_streak: number; is_me?: boolean };

export default function LeaderboardPage() {
  const { token, user } = useAuth();
  const [top, setTop] = useState<Row[]>([]);
  const [myRank, setMyRank] = useState(0);
  const [myStreak, setMyStreak] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    setLoading(true);
    apiFetch<{ top: Row[]; my_rank: number; my_streak: number }>("/leaderboard/", {
      token,
    })
      .then(({ data }) => {
        if (cancelled) return;
        setTop(data.top);
        setMyRank(data.my_rank);
        setMyStreak(data.my_streak);
        setError(null);
      })
      .catch((e: { error?: string }) => {
        if (!cancelled) setError(e.error || "Could not load leaderboard.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  if (loading) {
    return (
      <div className="flex min-h-[45vh] flex-col items-center justify-center gap-4">
        <div className="h-11 w-11 animate-spin rounded-full border-2 border-emerald-600/30 border-t-emerald-600" />
        <p className="text-sm text-stone-500">Loading leaderboard…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="rounded-3xl border border-red-200/80 bg-red-50 px-6 py-5 text-red-800"
        role="alert"
      >
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
          Community
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">Leaderboard</h1>
        <p className="mt-2 max-w-xl text-sm text-stone-600">
          Ranked by current streak. We only show display names — never emails.
        </p>
      </header>

      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-600 via-teal-600 to-cyan-700 px-6 py-8 text-white shadow-lg shadow-emerald-900/15 sm:px-8 sm:py-10">
        <div
          className="pointer-events-none absolute -right-16 top-0 size-48 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-100/90">
          Your standing
        </p>
        <p className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          #{myRank}
          <span className="mx-2 font-normal text-emerald-100/80">·</span>
          {myStreak} day streak
        </p>
        <p className="mt-2 text-sm text-emerald-50/95">
          Signed in as <span className="font-semibold text-white">{user?.display_name}</span>
        </p>
      </section>

      <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm ring-1 ring-stone-100/60">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-stone-100 bg-stone-50/80 text-xs font-semibold uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-5 py-4 sm:px-6">#</th>
              <th className="px-5 py-4 sm:px-6">Member</th>
              <th className="px-5 py-4 text-right sm:px-6">Streak</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {top.map((row, i) => (
              <tr
                key={row.user_id}
                className={
                  row.is_me
                    ? "bg-emerald-50/70"
                    : "transition hover:bg-stone-50/80"
                }
              >
                <td className="px-5 py-3.5 font-medium text-stone-700 sm:px-6">{i + 1}</td>
                <td className="px-5 py-3.5 text-stone-900 sm:px-6">
                  {row.display_name}
                  {row.is_me ? (
                    <span className="ml-2 inline-flex rounded-full bg-emerald-200/80 px-2 py-0.5 text-xs font-semibold text-emerald-900">
                      You
                    </span>
                  ) : null}
                </td>
                <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-stone-900 sm:px-6">
                  {row.current_streak}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!top.length ? (
          <p className="p-8 text-center text-sm text-stone-600">
            No entries yet. Build a streak and check back — others will show up as they join.
          </p>
        ) : null}
      </div>
    </div>
  );
}
