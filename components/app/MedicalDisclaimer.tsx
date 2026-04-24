export default function MedicalDisclaimer({ compact }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-center text-xs text-gray-500">
        Smart Diet Planner offers general wellness ideas only. It is not medical
        advice. Consult a qualified professional for health conditions, allergies,
        or medications.
      </p>
    );
  }
  return (
    <div className="rounded-xl border border-amber-100 bg-amber-50/80 p-4 text-sm text-amber-950">
      <p className="font-medium">Important</p>
      <p className="mt-1 text-amber-900/90">
        This app provides educational meal ideas and habit tracking. It does not
        diagnose, treat, or prevent disease. Always follow guidance from your
        clinician, especially if you are pregnant, managing an eating disorder, or
        take medications that affect diet.
      </p>
    </div>
  );
}
