"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import MedicalDisclaimer from "@/components/app/MedicalDisclaimer";
import { DietGoalPick, DietLifestyleForm } from "@/components/app/DietFields";
import { useAuth } from "@/components/providers/AuthProvider";
import { apiFetch } from "@/lib/api";
import { buildGoalString, DIET_GOALS } from "@/lib/diet-constants";
import { primaryBtn, primaryBtnBlock, secondaryBtn } from "@/lib/auth-ui";

const STEP_LABELS = ["Goal", "Lifestyle", "Review"];

export default function OnboardingClient() {
  const router = useRouter();
  const { token, refreshMe } = useAuth();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string>(DIET_GOALS[0].label);
  const [goalDetail, setGoalDetail] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const timezone = useMemo(
    () =>
      typeof Intl !== "undefined"
        ? Intl.DateTimeFormat().resolvedOptions().timeZone
        : "UTC",
    []
  );
  const [activity, setActivity] = useState("moderate");
  const [diet, setDiet] = useState("omnivore");
  const [allergies, setAllergies] = useState("");
  const [mealsPerDay, setMealsPerDay] = useState("3");
  const [cooking, setCooking] = useState("sometimes");
  const [budget, setBudget] = useState("2000");
  const [currency, setCurrency] = useState("INR");
  const [kitchen, setKitchen] = useState("full");
  const [dislikes, setDislikes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const questionnaire = useMemo(
    () => ({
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
    }),
    [
      activity,
      diet,
      allergies,
      mealsPerDay,
      cooking,
      budget,
      currency,
      kitchen,
      dislikes,
      weightKg,
      heightCm,
    ]
  );

  async function savePartial(completed: boolean) {
    if (!token) return;
    const fullGoal = buildGoalString(goal, goalDetail);
    await apiFetch("/onboarding/", {
      method: "PUT",
      token,
      body: JSON.stringify({
        goal: fullGoal,
        questionnaire,
        timezone,
        onboarding_completed: completed,
      }),
    });
  }

  async function nextFromStep0() {
    setError(null);
    setBusy(true);
    try {
      await savePartial(false);
      setStep(1);
    } catch (e: unknown) {
      setError((e as { error?: string }).error || "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  async function nextFromStep1() {
    setError(null);
    setBusy(true);
    try {
      await savePartial(false);
      setStep(2);
    } catch (e: unknown) {
      setError((e as { error?: string }).error || "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  async function finish() {
    setError(null);
    setBusy(true);
    try {
      await savePartial(true);
      await apiFetch("/plan/generate", { method: "POST", token });
      await refreshMe();
      router.replace("/dashboard");
    } catch (e: unknown) {
      setError((e as { error?: string }).error || "Could not generate plan.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Setup</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">Set up for your week</h1>
        <p className="mt-2 text-sm text-stone-600">
          A few short steps, simple English. It helps the app make a 7 day plan that starts on the
          day you build it, with home style Indian and mixed foods that match your goal and money.
        </p>
      </header>

      <div className="mt-8 flex gap-3 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex min-w-0 flex-1 flex-col gap-2">
            <div
              className={`h-2 rounded-full transition ${
                i <= step ? "bg-emerald-500" : "bg-stone-200"
              }`}
            />
            <span
              className={`hidden text-xs font-medium sm:block ${
                i === step ? "text-emerald-800" : "text-stone-400"
              }`}
            >
              {STEP_LABELS[i]}
            </span>
          </div>
        ))}
      </div>

      {error ? (
        <div
          className="mt-6 rounded-2xl border border-red-200/80 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      ) : null}

      <div className="mt-10 rounded-3xl border border-stone-200/80 bg-white/90 p-6 shadow-sm ring-1 ring-stone-100/80 sm:p-8">
        <div className="space-y-6">
          {step === 0 ? (
            <>
              <DietGoalPick
                goal={goal}
                goalDetail={goalDetail}
                onGoal={setGoal}
                onGoalDetail={setGoalDetail}
                disabled={false}
              />
              <MedicalDisclaimer />
              <button
                type="button"
                onClick={nextFromStep0}
                disabled={busy}
                className={primaryBtnBlock}
              >
                {busy ? "Saving…" : "Continue"}
              </button>
            </>
          ) : null}

          {step === 1 ? (
            <>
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
                showMedicalDisclaimer={false}
              />
              <div className="flex gap-3 pt-2">
                <button type="button" className={secondaryBtn} onClick={() => setStep(0)}>
                  Back
                </button>
                <button type="button" disabled={busy} className={primaryBtn} onClick={nextFromStep1}>
                  {busy ? "Saving…" : "Continue"}
                </button>
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div className="rounded-2xl border border-stone-100 bg-stone-50/50 p-6 text-sm text-stone-700">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Summary
                </p>
                <ul className="mt-4 space-y-2">
                  <li>
                    <span className="text-stone-500">Goal:</span>{" "}
                    <span className="font-medium text-stone-900">
                      {buildGoalString(goal, goalDetail)}
                    </span>
                  </li>
                  {(weightKg.trim() || heightCm.trim()) && (
                    <li>
                      <span className="text-stone-500">Body (for size of meals):</span>{" "}
                      <span className="font-medium text-stone-900">
                        {[weightKg.trim() && `${weightKg.trim()} kg`, heightCm.trim() && `${heightCm.trim()} cm`]
                          .filter(Boolean)
                          .join(", ")}
                      </span>
                    </li>
                  )}
                  <li>
                    <span className="text-stone-500">Activity:</span>{" "}
                    <span className="font-medium text-stone-900">{activity}</span>
                  </li>
                  <li>
                    <span className="text-stone-500">Diet:</span>{" "}
                    <span className="font-medium text-stone-900">{diet}</span>
                  </li>
                  <li>
                    <span className="text-stone-500">Budget:</span>{" "}
                    <span className="font-medium text-stone-900">
                      {budget} {currency} / week (approx.)
                    </span>
                  </li>
                  <li>
                    <span className="text-stone-500">Meals/day:</span>{" "}
                    <span className="font-medium text-stone-900">{mealsPerDay}</span>
                  </li>
                </ul>
              </div>
              <MedicalDisclaimer />
              <div className="flex gap-3 pt-2">
                <button type="button" className={secondaryBtn} onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="button" disabled={busy} className={primaryBtn} onClick={finish}>
                  {busy ? "Generating…" : "Generate my week"}
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
