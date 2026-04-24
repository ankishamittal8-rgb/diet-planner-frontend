"use client";

import { useEffect, useMemo, useState } from "react";

import { friendlyDateFromIso, lastNDaysISO, localTodayISO, parseIsoLocal } from "@/lib/date-fmt";
import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch } from "@/lib/api";

const REASONS: { id: string; label: string; hint: string }[] = [
  { id: "time", label: "Ran out of time", hint: "Life happens" },
  { id: "cravings", label: "Cravings", hint: "Body wanted something else" },
  { id: "budget", label: "Budget", hint: "Had to stretch the wallet" },
  { id: "social", label: "Ate out / social", hint: "Worth the memory" },
  { id: "unwell", label: "Under the weather", hint: "Rest matters" },
  { id: "forgot", label: "Totally forgot", hint: "Reset and go again" },
  { id: "other", label: "Something else", hint: "Your story" },
];

const MOODS = [
  { v: 1, emoji: "😔", label: "Rough" },
  { v: 2, emoji: "😕", label: "Low" },
  { v: 3, emoji: "😐", label: "OK" },
  { v: 4, emoji: "🙂", label: "Good" },
  { v: 5, emoji: "✨", label: "Great" },
];

export default function CheckInPage() {
  const { token } = useAuth();
  const today = useMemo(() => localTodayISO(), []);
  const [date, setDate] = useState(today);
  const [status, setStatus] = useState<"completed" | "partial" | "skipped">(
    "completed"
  );
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [mood, setMood] = useState<number | "">("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [streak, setStreak] = useState<number | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const [showMoreDates, setShowMoreDates] = useState(false);

  const weekDays = useMemo(() => {
    const isos = lastNDaysISO(7);
    return isos.map((iso) => {
      const d = parseIsoLocal(iso);
      const dayNum = d.getDate();
      const wk = d.toLocaleDateString(undefined, { weekday: "short" });
      return { iso, wk, dayNum, isToday: iso === today };
    });
  }, [today]);

  useEffect(() => {
    if (!token) return;
    const center = new Date(date + "T12:00:00");
    const fromD = new Date(center);
    fromD.setDate(fromD.getDate() - 14);
    const toD = new Date(center);
    toD.setDate(toD.getDate() + 14);
    const from = `${fromD.getFullYear()}-${String(fromD.getMonth() + 1).padStart(2, "0")}-${String(fromD.getDate()).padStart(2, "0")}`;
    const to = `${toD.getFullYear()}-${String(toD.getMonth() + 1).padStart(2, "0")}-${String(toD.getDate()).padStart(2, "0")}`;
    apiFetch<{ checkins: { date: string; status: string }[] }>(
      `/checkins/?from=${from}&to=${to}`,
      { token }
    )
      .then(({ data }) => {
        const hit = data.checkins.find((c) => c.date === date);
        if (hit) setStatus(hit.status as typeof status);
        else setStatus("completed");
      })
      .catch(() => {});
  }, [token, date]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setError(null);
    setMessage(null);
    setCelebrate(false);
    setBusy(true);
    try {
      const { data } = await apiFetch<{ current_streak: number }>("/checkins/", {
        method: "POST",
        token,
        body: JSON.stringify({
          date,
          status,
          reason_code: status === "completed" ? "" : reason || "other",
          note: status === "completed" ? "" : note,
          mood: mood === "" ? null : mood,
        }),
      });
      setStreak(data.current_streak);
      setCelebrate(true);
      setMessage(
        status === "completed"
          ? "Logged. That’s the kind of honesty that builds habits."
          : "Noted — no judgment here. Showing up in the app still counts."
      );
    } catch (err: unknown) {
      setError((err as { error?: string }).error || "Could not save. Try again?");
    } finally {
      setBusy(false);
    }
  }

  const statusCards = [
    {
      value: "completed" as const,
      title: "Nailed it",
      sub: "Mostly stuck to the plan",
      icon: "✓",
      ring: "ring-emerald-400/60",
      bg: "bg-emerald-50/90",
    },
    {
      value: "partial" as const,
      title: "Sort of",
      sub: "Some wins, some slips",
      icon: "~",
      ring: "ring-amber-300/70",
      bg: "bg-amber-50/80",
    },
    {
      value: "skipped" as const,
      title: "Off track",
      sub: "Plan didn’t happen today",
      icon: "…",
      ring: "ring-slate-300/80",
      bg: "bg-slate-50/90",
    },
  ];

  return (
    <div className="mx-auto max-w-lg pb-8 sm:max-w-2xl">
      <div className="text-center sm:text-left">
        <p className="text-sm font-medium text-emerald-700">Check-in</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          How did today go?
        </h1>
        <p className="mt-2 text-base text-gray-600">
          Tap a day, pick a vibe, optional mood — takes under a minute.
        </p>
      </div>

      {/* Week strip */}
      <div className="mt-8">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-400 sm:text-left">
          Pick a day
        </p>
        <div className="flex justify-between gap-1.5 overflow-x-auto pb-1 pt-1 sm:justify-start sm:gap-2">
          {weekDays.map(({ iso, wk, dayNum, isToday }) => {
            const selected = date === iso;
            return (
              <button
                key={iso}
                type="button"
                onClick={() => {
                  setDate(iso);
                  setCelebrate(false);
                  setMessage(null);
                }}
                className={`flex min-h-[4.25rem] min-w-[3.25rem] shrink-0 flex-col items-center justify-center rounded-2xl border-2 px-2 py-2 text-center transition sm:min-w-[3.5rem] ${
                  selected
                    ? "border-emerald-500 bg-emerald-500 text-white shadow-md shadow-emerald-600/20"
                    : "border-transparent bg-white text-gray-700 shadow-sm ring-1 ring-gray-100 hover:ring-emerald-200"
                }`}
              >
                <span
                  className={`text-[10px] font-bold uppercase ${selected ? "text-emerald-100" : "text-gray-400"}`}
                >
                  {wk}
                </span>
                <span className="text-lg font-bold tabular-nums">{dayNum}</span>
                {isToday ? (
                  <span
                    className={`mt-0.5 text-[9px] font-semibold uppercase ${selected ? "text-emerald-100" : "text-emerald-600"}`}
                  >
                    Today
                  </span>
                ) : (
                  <span className="mt-0.5 h-3" />
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setShowMoreDates((s) => !s)}
          className="mt-3 w-full text-center text-sm font-medium text-emerald-700 hover:text-emerald-800 sm:text-left"
        >
          {showMoreDates ? "Hide calendar" : "Pick another date…"}
        </button>
        {showMoreDates ? (
          <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
            <label className="mb-2 block text-xs font-medium text-gray-500">
              Calendar
            </label>
            <input
              type="date"
              className="form-input w-full max-w-xs rounded-xl border-gray-200 py-2.5"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        ) : null}
      </div>

      <p className="mt-6 text-center text-sm text-gray-500 sm:text-left">
        {friendlyDateFromIso(date)}
      </p>

      <form onSubmit={submit} className="mt-6 space-y-8">
        <div>
          <p className="mb-4 text-center text-sm font-semibold text-gray-800 sm:text-left">
            Compared to your plan…
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {statusCards.map((c) => {
              const on = status === c.value;
              return (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => {
                    setStatus(c.value);
                    setCelebrate(false);
                    setMessage(null);
                  }}
                  className={`relative flex min-h-[7.5rem] flex-col items-center justify-center rounded-3xl p-4 text-center transition ${
                    on
                      ? `scale-[1.02] shadow-lg ${c.bg} ring-2 ${c.ring}`
                      : `${c.bg} opacity-90 ring-1 ring-gray-100 hover:opacity-100 hover:shadow-md`
                  }`}
                >
                  <span
                    className={`mb-2 flex size-11 items-center justify-center rounded-2xl text-lg font-bold ${
                      on ? "bg-white/80 text-gray-900" : "bg-white/60 text-gray-600"
                    }`}
                    aria-hidden
                  >
                    {c.icon}
                  </span>
                  <span className="font-semibold text-gray-900">{c.title}</span>
                  <span className="mt-1 text-xs text-gray-600">{c.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        {status !== "completed" ? (
          <div className="space-y-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100 sm:p-6">
            <p className="text-sm font-semibold text-gray-900">
              What got in the way?
            </p>
            <p className="text-xs text-gray-500">No wrong answers — this shapes your tips.</p>
            <div className="flex flex-wrap gap-2">
              {REASONS.map((r) => {
                const on = reason === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setReason(r.id)}
                    className={`min-h-11 rounded-2xl border-2 px-4 py-2 text-left text-sm font-medium transition ${
                      on
                        ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                        : "border-gray-100 bg-gray-50/80 text-gray-800 hover:border-gray-200"
                    }`}
                  >
                    <span className="block">{r.label}</span>
                    <span className="mt-0.5 block text-[11px] font-normal text-gray-500">
                      {r.hint}
                    </span>
                  </button>
                );
              })}
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-400">
                Anything to add? (optional)
              </label>
              <textarea
                className="form-input w-full rounded-2xl border-gray-200 py-3 text-sm"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Work dinner, felt stressed…"
              />
            </div>
          </div>
        ) : null}

        <div>
          <p className="mb-3 text-center text-sm font-semibold text-gray-800 sm:text-left">
            Mood snapshot (optional)
          </p>
          <div className="flex justify-center gap-2 sm:justify-start sm:gap-3">
            {MOODS.map((m) => {
              const on = mood === m.v;
              return (
                <button
                  key={m.v}
                  type="button"
                  aria-label={m.label}
                  onClick={() => setMood(on ? "" : m.v)}
                  className={`flex size-12 flex-col items-center justify-center rounded-2xl text-xl transition sm:size-14 ${
                    on
                      ? "bg-gray-900 text-white shadow-lg ring-2 ring-emerald-400/50"
                      : "bg-white text-gray-600 shadow-sm ring-1 ring-gray-100 hover:bg-gray-50"
                  }`}
                >
                  {m.emoji}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-xs text-gray-400 sm:text-left">
            Tap again to clear
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl bg-red-50 px-4 py-3 text-center text-sm text-red-800">
            {error}
          </div>
        ) : null}

        {message ? (
          <div
            className={`rounded-3xl px-5 py-6 text-center transition sm:text-left ${
              celebrate
                ? "bg-linear-to-br from-emerald-50 to-teal-50 ring-2 ring-emerald-200/60"
                : "bg-gray-50"
            }`}
          >
            <p className="text-base font-semibold text-gray-900">{message}</p>
            {streak !== null ? (
              <p className="mt-2 text-sm text-emerald-800">
                Current streak: <span className="font-bold tabular-nums">{streak}</span>{" "}
                {streak === 1 ? "day" : "days"}
              </p>
            ) : null}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="flex w-full min-h-14 items-center justify-center rounded-2xl bg-linear-to-r from-emerald-600 to-teal-600 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-500 disabled:opacity-55"
        >
          {busy ? "Saving…" : "Save my check-in"}
        </button>
      </form>
    </div>
  );
}
