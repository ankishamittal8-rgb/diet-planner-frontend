"use client";

import { useEffect, useMemo, useState } from "react";

import Link from "next/link";

import { parseIsoLocal, weekRangeFromStartIso } from "@/lib/date-fmt";
import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch } from "@/lib/api";

type MealBlock = { name?: string; notes?: string };
type DayPlan = {
  day_index?: number;
  label?: string;
  meals?: {
    breakfast?: MealBlock;
    lunch?: MealBlock;
    dinner?: MealBlock;
    snacks?: MealBlock[];
  };
  hydration_tip?: string;
  budget_tip?: string;
};

type PlanPayload = {
  week_start?: string;
  days?: DayPlan[];
  shopping_tips?: string[];
  weekly_summary?: string;
};

const MEAL_STYLE: Record<string, { accent: string; bar: string; label: string }> = {
  breakfast: {
    accent: "from-amber-50 to-orange-50/80",
    bar: "bg-amber-400",
    label: "Breakfast",
  },
  lunch: {
    accent: "from-emerald-50 to-teal-50/80",
    bar: "bg-emerald-500",
    label: "Lunch",
  },
  dinner: {
    accent: "from-violet-50 to-indigo-50/70",
    bar: "bg-violet-500",
    label: "Dinner",
  },
};

export default function PlanPage() {
  const { token, user, refreshMe } = useAuth();
  const [weekStart, setWeekStart] = useState<string | null>(null);
  const [plan, setPlan] = useState<PlanPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [genBusy, setGenBusy] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    setLoading(true);
    apiFetch<{ week_start: string | null; plan: PlanPayload | null }>(
      "/plan/current",
      { token }
    )
      .then(({ data }) => {
        if (cancelled) return;
        setWeekStart(data.week_start);
        setPlan(data.plan);
        setError(null);
        const days = data.plan?.days?.length ?? 0;
        if (days && data.week_start) {
          const today = new Date();
          today.setHours(12, 0, 0, 0);
          let best = 0;
          let bestDiff = Infinity;
          for (let i = 0; i < days; i++) {
            const d = parseIsoLocal(data.week_start);
            d.setDate(d.getDate() + i);
            const diff = Math.abs(d.getTime() - today.getTime());
            if (diff < bestDiff) {
              bestDiff = diff;
              best = i;
            }
          }
          setActiveDay(best);
        } else setActiveDay(0);
      })
      .catch((e: { error?: string }) => {
        if (!cancelled) setError(e.error || "Could not load plan.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const weekLabel = useMemo(() => {
    if (!weekStart) return "";
    return weekRangeFromStartIso(weekStart);
  }, [weekStart]);

  const active = plan?.days?.[activeDay];

  async function deletePlan() {
    if (!token) return;
    if (
      !window.confirm(
        "Delete this meal plan? You can change your goal and food details in Profile, then make a new plan here."
      )
    ) {
      return;
    }
    setDeleteError(null);
    setDeleting(true);
    try {
      await apiFetch<{ deleted: number }>("/plan/", { method: "DELETE", token });
      setPlan(null);
      setWeekStart(null);
      await refreshMe();
    } catch (e: unknown) {
      setDeleteError((e as { error?: string }).error || "Could not delete plan.");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <div className="size-12 animate-spin rounded-full border-[3px] border-emerald-200 border-t-emerald-600" />
        <p className="text-sm text-stone-500">Plating your week…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl bg-red-50 px-6 py-5 text-center text-red-800">
        <p className="font-semibold">Couldn&apos;t load your plan</p>
        <p className="mt-1 text-sm opacity-90">{error}</p>
      </div>
    );
  }

  if (!plan || !plan.days?.length) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-stone-200 bg-white px-8 py-12 text-center shadow-sm">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100 text-2xl font-bold text-emerald-800">
          7
        </div>
        <h1 className="text-2xl font-bold text-stone-900">No plan yet</h1>
        <p className="mt-3 text-stone-600">
          If you have not set up, we will walk you through. If you removed an old plan, you can
          make a new 7 day plan here after you set food details in Profile.
        </p>
        {user?.onboarding_completed ? (
          <div className="mt-6 flex flex-col items-center gap-3">
            <button
              type="button"
              disabled={!token || genBusy}
              onClick={async () => {
                if (!token) return;
                setGenBusy(true);
                setGenError(null);
                try {
                  const { data } = await apiFetch<{
                    week_start: string | null;
                    plan: PlanPayload | null;
                  }>("/plan/generate", { method: "POST", token });
                  setWeekStart(data.week_start);
                  setPlan(data.plan);
                  setActiveDay(0);
                  await refreshMe();
                } catch (e: unknown) {
                  setGenError(
                    (e as { error?: string }).error || "Could not make a plan. Check Profile details."
                  );
                } finally {
                  setGenBusy(false);
                }
              }}
              className="inline-flex min-h-12 w-full max-w-sm items-center justify-center rounded-2xl bg-emerald-600 px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 disabled:opacity-50"
            >
              {genBusy ? "Creating…" : "Make my 7 day plan"}
            </button>
            {genError ? (
              <p className="text-sm text-red-700" role="alert">
                {genError}
              </p>
            ) : null}
            <p className="text-sm text-stone-500">
              Need to change your goal or food first? Open{" "}
              <Link href="/profile" className="font-semibold text-emerald-800">
                Profile
              </Link>
            </p>
          </div>
        ) : (
          <Link
            href="/onboarding"
            className="mt-8 inline-flex min-h-12 w-full max-w-sm items-center justify-center rounded-2xl bg-emerald-600 px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700"
          >
            Set up my week
          </Link>
        )}
        <Link
          href="/dashboard"
          className="mt-6 block text-sm font-semibold text-emerald-800 hover:underline"
        >
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-8">
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-700 via-teal-700 to-cyan-800 px-6 py-10 text-white shadow-xl shadow-emerald-900/15 sm:px-10">
        <div
          className="pointer-events-none absolute -right-24 top-0 size-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden
        />
        <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100/90">
          This week&apos;s plan
        </p>
        <h1 className="relative mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Your meals, day by day
        </h1>
        <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-emerald-50/95 sm:text-base">
          Your 7 days: <span className="font-semibold text-white">{weekLabel}</span>. Day 1 is the
          day you made this plan. Tap a day below for meals and tips.
        </p>
        {plan.weekly_summary ? (
          <p className="relative mt-6 max-w-2xl rounded-2xl bg-black/15 px-4 py-3 text-sm leading-relaxed text-white/95 backdrop-blur-sm">
            {plan.weekly_summary}
          </p>
        ) : null}
      </section>

      <div className="-mt-2 overflow-x-auto pb-2">
        <div className="flex min-w-0 gap-2 px-0.5 sm:flex-wrap sm:justify-center">
          {plan.days.map((day, idx) => {
            const label = day.label || `Day ${idx + 1}`;
            const on = activeDay === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveDay(idx)}
                className={`shrink-0 rounded-2xl px-4 py-2.5 text-sm font-semibold transition sm:min-w-[5.5rem] ${
                  on
                    ? "bg-stone-900 text-white shadow-lg"
                    : "bg-white text-stone-700 shadow-sm ring-1 ring-stone-200 hover:ring-emerald-200"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {active ? (
        <div className="space-y-4">
          {(["breakfast", "lunch", "dinner"] as const).map((key) => {
            const block = active.meals?.[key];
            if (!block?.name) return null;
            const st = MEAL_STYLE[key];
            return (
              <article
                key={key}
                className={`relative overflow-hidden rounded-3xl bg-linear-to-br ${st.accent} p-5 shadow-sm ring-1 ring-black/5 sm:p-6`}
              >
                <div className={`absolute left-0 top-0 h-full w-1.5 ${st.bar}`} aria-hidden />
                <div className="pl-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
                    {st.label}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-stone-900 sm:text-2xl">{block.name}</h2>
                  {block.notes ? (
                    <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
                      {block.notes}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}

          {active.meals?.snacks?.length ? (
            <div className="rounded-3xl border border-cyan-100/80 bg-linear-to-br from-cyan-50/90 to-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-800">Snacks</p>
              <ul className="mt-4 space-y-3">
                {active.meals.snacks.map((s, i) => (
                  <li
                    key={i}
                    className="flex gap-3 rounded-2xl bg-white/80 px-4 py-3 text-stone-800 shadow-sm ring-1 ring-cyan-100/60"
                  >
                    <span className="text-lg" aria-hidden>
                      ·
                    </span>
                    <div>
                      <p className="font-medium">{s.name}</p>
                      {s.notes ? (
                        <p className="mt-1 text-sm text-stone-600">{s.notes}</p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="grid gap-3 sm:grid-cols-2">
            {active.hydration_tip ? (
              <div className="rounded-2xl bg-sky-50/90 px-5 py-4 text-sm text-sky-950 ring-1 ring-sky-100">
                <span className="font-semibold text-sky-900">Hydration · </span>
                {active.hydration_tip}
              </div>
            ) : null}
            {active.budget_tip ? (
              <div className="rounded-2xl bg-amber-50/90 px-5 py-4 text-sm text-amber-950 ring-1 ring-amber-100">
                <span className="font-semibold text-amber-900">Budget · </span>
                {active.budget_tip}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {plan.shopping_tips?.length ? (
        <section className="rounded-3xl border border-emerald-100/80 bg-linear-to-br from-emerald-50/90 via-white to-teal-50/40 p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-bold text-stone-900 sm:text-xl">Shopping & prep tips</h2>
          <p className="mt-1 text-sm text-stone-600">
            A few ideas to make the grocery run smoother for this week.
          </p>
          <ul className="mt-6 space-y-3">
            {plan.shopping_tips.map((t, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-2xl bg-white/90 px-4 py-3 text-sm leading-relaxed text-stone-700 shadow-sm ring-1 ring-emerald-100/50"
              >
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/check-in"
          className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-stone-900 px-8 text-sm font-semibold text-white hover:bg-stone-800"
        >
          Log today&apos;s check-in
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-stone-200 bg-white px-8 text-sm font-semibold text-stone-800 hover:bg-stone-50"
        >
          Dashboard
        </Link>
      </div>

      <section className="rounded-3xl border border-red-200/60 bg-red-50/50 p-6 sm:p-8">
        <h2 className="text-base font-semibold text-stone-900">Start over</h2>
        <p className="mt-2 text-sm text-stone-600">
          Delete this plan to edit your goal and food details in{" "}
          <Link href="/profile" className="font-semibold text-emerald-800 underline">
            Profile
          </Link>
          . After you save, come back here to make a new 7 day plan.
        </p>
        {deleteError ? (
          <p className="mt-3 text-sm text-red-800" role="alert">
            {deleteError}
          </p>
        ) : null}
        <button
          type="button"
          onClick={deletePlan}
          disabled={deleting}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-2xl border border-red-300 bg-white px-5 text-sm font-semibold text-red-800 transition hover:bg-red-50 disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Delete this plan"}
        </button>
      </section>
    </div>
  );
}
