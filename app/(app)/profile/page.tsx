"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { DietGoalPick, DietLifestyleForm } from "@/components/app/DietFields";
import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch, type UserMe } from "@/lib/api";
import { buildGoalString, parseStoredGoal } from "@/lib/diet-constants";
import { field, fieldLabel, primaryBtnBlock } from "@/lib/auth-ui";

function qString(q: Record<string, string | undefined> | null | undefined, key: string, fallback: string) {
  const v = q?.[key];
  return typeof v === "string" && v ? v : fallback;
}

export default function ProfilePage() {
  const { token, user, logout, refreshMe } = useAuth();
  const hasActivePlan = user?.has_active_plan === true;

  const [displayName, setDisplayName] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  const [optIn, setOptIn] = useState(true);
  const [accountMessage, setAccountMessage] = useState<string | null>(null);
  const [accountError, setAccountError] = useState<string | null>(null);
  const [dietMessage, setDietMessage] = useState<string | null>(null);
  const [dietError, setDietError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [goal, setGoal] = useState<string>("");
  const [goalDetail, setGoalDetail] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [activity, setActivity] = useState("moderate");
  const [diet, setDiet] = useState("omnivore");
  const [allergies, setAllergies] = useState("");
  const [mealsPerDay, setMealsPerDay] = useState("3");
  const [cooking, setCooking] = useState("sometimes");
  const [budget, setBudget] = useState("2000");
  const [currency, setCurrency] = useState("INR");
  const [kitchen, setKitchen] = useState("full");
  const [dislikes, setDislikes] = useState("");

  const syncDietFromUser = useCallback((u: UserMe) => {
    const parsed = parseStoredGoal(u.goal);
    setGoal(parsed.goal);
    setGoalDetail(parsed.goalDetail);
    const q = u.questionnaire;
    setWeightKg(qString(q, "weight_kg", ""));
    setHeightCm(qString(q, "height_cm", ""));
    setActivity(qString(q, "activity_level", "moderate"));
    setDiet(qString(q, "diet_pattern", "omnivore"));
    setAllergies(qString(q, "allergies", ""));
    setMealsPerDay(qString(q, "meals_per_day", "3"));
    setCooking(qString(q, "cooking_level", "sometimes"));
    setBudget(qString(q, "weekly_budget_amount", "2000"));
    setCurrency(qString(q, "budget_currency", "INR"));
    setKitchen(qString(q, "kitchen_tools", "full"));
    setDislikes(qString(q, "dislikes", ""));
  }, []);

  useEffect(() => {
    if (!user) return;
    setDisplayName(user.display_name || "");
    setTimezone(user.timezone || "UTC");
    setOptIn(user.leaderboard_opt_in !== false);
    syncDietFromUser(user);
  }, [user, syncDietFromUser]);

  async function saveAccount(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setBusy(true);
    setAccountError(null);
    setAccountMessage(null);
    try {
      await apiFetch<UserMe>("/me", {
        method: "PUT",
        token,
        body: JSON.stringify({
          display_name: displayName,
          timezone,
          leaderboard_opt_in: optIn,
        }),
      });
      await refreshMe();
      setAccountMessage("Account details saved.");
    } catch (err: unknown) {
      setAccountError((err as { error?: string }).error || "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  async function saveDiet(e: React.FormEvent) {
    e.preventDefault();
    if (!token || hasActivePlan) return;
    setBusy(true);
    setDietError(null);
    setDietMessage(null);
    try {
      const questionnaire = {
        activity_level: activity,
        diet_pattern: diet,
        allergies: allergies.trim(),
        meals_per_day: mealsPerDay,
        cooking_level: cooking,
        weekly_budget_amount: budget,
        budget_currency: currency,
        kitchen_tools: kitchen,
        dislikes: dislikes.trim(),
        weight_kg: weightKg.trim() || undefined,
        height_cm: heightCm.trim() || undefined,
      };
      await apiFetch("/onboarding/", {
        method: "PUT",
        token,
        body: JSON.stringify({
          goal: buildGoalString(goal, goalDetail),
          questionnaire,
          timezone,
          onboarding_completed: true,
        }),
      });
      await refreshMe();
      setDietMessage("Diet details saved. You can make a new plan from the Plan page when you are ready.");
    } catch (err: unknown) {
      setDietError((err as { error?: string }).error || "Could not save diet details.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-10">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Account</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">Profile</h1>
        <p className="mt-2 text-sm text-stone-600">
          Your name, region, and how you show on the board. Below that, your goal and food details
          for new meal plans. To change those, remove your current plan first.
        </p>
      </header>

      <form
        onSubmit={saveAccount}
        className="space-y-5 rounded-3xl border border-stone-200/80 bg-white/90 p-8 shadow-sm ring-1 ring-stone-100/80"
      >
        <h2 className="text-lg font-semibold text-stone-900">Account</h2>
        <div>
          <label className={fieldLabel} htmlFor="displayName">
            Display name
          </label>
          <input
            id="displayName"
            className={field}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="timezone">
            Home region <span className="font-normal normal-case text-stone-400">(optional)</span>
          </label>
          <input
            id="timezone"
            className={field}
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            placeholder="e.g. Asia/Kolkata"
          />
          <p className="mt-2 text-xs leading-relaxed text-stone-500">
            For reminders. Check ins follow your device clock.
          </p>
        </div>
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-stone-100 bg-stone-50/60 p-4 text-sm text-stone-800">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500/30"
            checked={optIn}
            onChange={(e) => setOptIn(e.target.checked)}
          />
          <span>Show me on the public leaderboard</span>
        </label>

        {accountError ? (
          <div
            className="rounded-2xl border border-red-200/80 bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            {accountError}
          </div>
        ) : null}
        {accountMessage ? (
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            {accountMessage}
          </div>
        ) : null}

        <button type="submit" disabled={busy} className={primaryBtnBlock}>
          {busy ? "Saving…" : "Save account"}
        </button>
      </form>

      <div className="rounded-3xl border border-stone-200/80 bg-white/90 p-8 shadow-sm ring-1 ring-stone-100/80">
        <h2 className="text-lg font-semibold text-stone-900">Goal and food details</h2>
        <p className="mt-1 text-sm text-stone-600">
          This is what we use to build your 7 day plan. If a plan is active, these stay read only
          until you delete that plan.
        </p>

        {hasActivePlan ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-sm text-amber-950">
              You have a plan for your current 7 day window.{" "}
              <Link className="font-semibold text-amber-900 underline" href="/plan">
                Open My plan
              </Link>{" "}
              and delete it. Then you can edit here and make a new plan.
            </div>
            <DietGoalPick
              goal={goal}
              goalDetail={goalDetail}
              onGoal={() => {}}
              onGoalDetail={() => {}}
              disabled
            />
            <DietLifestyleForm
              weightKg={weightKg}
              setWeightKg={() => {}}
              heightCm={heightCm}
              setHeightCm={() => {}}
              activity={activity}
              setActivity={() => {}}
              diet={diet}
              setDiet={() => {}}
              allergies={allergies}
              setAllergies={() => {}}
              mealsPerDay={mealsPerDay}
              setMealsPerDay={() => {}}
              cooking={cooking}
              setCooking={() => {}}
              budget={budget}
              setBudget={() => {}}
              currency={currency}
              setCurrency={() => {}}
              kitchen={kitchen}
              setKitchen={() => {}}
              dislikes={dislikes}
              setDislikes={() => {}}
              disabled
            />
          </div>
        ) : (
          <form onSubmit={saveDiet} className="mt-6 space-y-6">
            <DietGoalPick
              goal={goal}
              goalDetail={goalDetail}
              onGoal={setGoal}
              onGoalDetail={setGoalDetail}
              disabled={false}
            />
            <DietLifestyleForm
              weightKg={weightKg}
              setWeightKg={setWeightKg}
              heightCm={heightCm}
              setHeightCm={setHeightCm}
              activity={activity}
              setActivity={setActivity}
              diet={diet}
              setDiet={setDiet}
              allergies={allergies}
              setAllergies={setAllergies}
              mealsPerDay={mealsPerDay}
              setMealsPerDay={setMealsPerDay}
              cooking={cooking}
              setCooking={setCooking}
              budget={budget}
              setBudget={setBudget}
              currency={currency}
              setCurrency={setCurrency}
              kitchen={kitchen}
              setKitchen={setKitchen}
              dislikes={dislikes}
              setDislikes={setDislikes}
              disabled={false}
            />
            {dietError ? (
              <div
                className="rounded-2xl border border-red-200/80 bg-red-50 px-4 py-3 text-sm text-red-800"
                role="alert"
              >
                {dietError}
              </div>
            ) : null}
            {dietMessage ? (
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                {dietMessage}
              </div>
            ) : null}
            <button type="submit" disabled={busy} className={primaryBtnBlock}>
              {busy ? "Saving…" : "Save goal and food details"}
            </button>
            <p className="text-sm text-stone-500">
              When you are done, go to{" "}
              <Link href="/plan" className="font-semibold text-emerald-800">
                My plan
              </Link>{" "}
              to build a new 7 day list.
            </p>
          </form>
        )}
      </div>

      <div className="rounded-3xl border border-stone-200/80 bg-linear-to-br from-stone-50/80 to-white p-8 shadow-sm ring-1 ring-stone-100/60">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Signed in as</p>
        <p className="mt-1 text-sm font-medium text-stone-900">{user?.email}</p>
        <button
          type="button"
          onClick={logout}
          className="mt-6 text-sm font-semibold text-red-600 transition hover:text-red-700"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
