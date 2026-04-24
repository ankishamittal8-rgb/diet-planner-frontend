export const DIET_GOALS = [
  { id: "lose_fat", label: "Lose extra weight slowly and safely", hint: "🎯" },
  { id: "maintain", label: "Stay at a healthy weight", hint: "⚖️" },
  { id: "muscle", label: "Eat to support muscle and training", hint: "💪" },
  { id: "energy", label: "Feel more energy in the day", hint: "🔋" },
  { id: "general", label: "Eat cleaner, home style", hint: "🥗" },
] as const;

/** Rebuild { main choice, extra line } from stored `goal` string. */
export function parseStoredGoal(full: string | null | undefined): {
  goal: string;
  goalDetail: string;
} {
  if (!full?.trim()) {
    return { goal: DIET_GOALS[0].label, goalDetail: "" };
  }
  for (const g of DIET_GOALS) {
    if (full === g.label) return { goal: g.label, goalDetail: "" };
    const sep = g.label + " | ";
    if (full.startsWith(sep)) {
      return { goal: g.label, goalDetail: full.slice(sep.length) };
    }
  }
  return { goal: DIET_GOALS[0].label, goalDetail: full };
}

export function buildGoalString(goal: string, goalDetail: string) {
  return [goal, goalDetail.trim()].filter(Boolean).join(" | ");
}
