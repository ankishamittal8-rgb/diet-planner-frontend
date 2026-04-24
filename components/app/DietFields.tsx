import MedicalDisclaimer from "@/components/app/MedicalDisclaimer";
import { field, fieldLabel, fieldSelect, primaryBtnBlock, secondaryBtn } from "@/lib/auth-ui";
import { DIET_GOALS } from "@/lib/diet-constants";

export function DietGoalPick({
  goal,
  goalDetail,
  onGoal,
  onGoalDetail,
  disabled,
}: {
  goal: string;
  goalDetail: string;
  onGoal: (v: string) => void;
  onGoalDetail: (v: string) => void;
  disabled: boolean;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className={fieldLabel}>What do you want first?</p>
        <p className="mb-3 text-sm text-stone-500">Tap one. This drives your whole week.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {DIET_GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              disabled={disabled}
              onClick={() => onGoal(g.label)}
              className={`flex items-start gap-2 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition disabled:opacity-60 ${
                goal === g.label
                  ? "border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500/20"
                  : "border-stone-200 bg-stone-50/40 text-stone-800 hover:border-stone-300 hover:bg-white"
              }`}
            >
              <span className="text-lg leading-none" aria-hidden>
                {g.hint}
              </span>
              <span className="min-w-0 pt-0.5">{g.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className={fieldLabel} htmlFor="diet-goal-note">
          Add a line if you need <span className="font-normal text-stone-400">(optional)</span>
        </label>
        <textarea
          id="diet-goal-note"
          className={`${field} min-h-[5.5rem] resize-y${disabled ? " bg-stone-100 text-stone-600" : ""}`}
          rows={3}
          value={goalDetail}
          onChange={(e) => onGoalDetail(e.target.value)}
          readOnly={disabled}
          placeholder="e.g. I train at 6 pm, no paneer, prefer south Indian breakfast"
        />
      </div>
    </div>
  );
}

export function DietLifestyleForm({
  weightKg,
  setWeightKg,
  heightCm,
  setHeightCm,
  activity,
  setActivity,
  diet,
  setDiet,
  allergies,
  setAllergies,
  mealsPerDay,
  setMealsPerDay,
  cooking,
  setCooking,
  budget,
  setBudget,
  currency,
  setCurrency,
  kitchen,
  setKitchen,
  dislikes,
  setDislikes,
  disabled,
  showMedicalDisclaimer = false,
  afterFields,
}: {
  weightKg: string;
  setWeightKg: (v: string) => void;
  heightCm: string;
  setHeightCm: (v: string) => void;
  activity: string;
  setActivity: (v: string) => void;
  diet: string;
  setDiet: (v: string) => void;
  allergies: string;
  setAllergies: (v: string) => void;
  mealsPerDay: string;
  setMealsPerDay: (v: string) => void;
  cooking: string;
  setCooking: (v: string) => void;
  budget: string;
  setBudget: (v: string) => void;
  currency: string;
  setCurrency: (v: string) => void;
  kitchen: string;
  setKitchen: (v: string) => void;
  dislikes: string;
  setDislikes: (v: string) => void;
  disabled: boolean;
  showMedicalDisclaimer?: boolean;
  afterFields?: React.ReactNode;
}) {
  const d = (c: string) => `${c} ${disabled ? "bg-stone-100 text-stone-600" : ""}`;

  return (
    <div className="space-y-6">
      {showMedicalDisclaimer ? <MedicalDisclaimer /> : null}
      <p className="text-sm text-stone-600">
        Your height and weight help the plan talk in bowls, roti count, and grams. You can leave
        them blank. We never show this to other users.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={fieldLabel} htmlFor="diet-weight">
            Weight (kg) <span className="text-stone-400">(optional)</span>
          </label>
          <input
            id="diet-weight"
            className={d(field)}
            inputMode="decimal"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            readOnly={disabled}
            placeholder="e.g. 72"
          />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="diet-height">
            Height (cm) <span className="text-stone-400">(optional)</span>
          </label>
          <input
            id="diet-height"
            className={d(field)}
            inputMode="numeric"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            readOnly={disabled}
            placeholder="e.g. 168"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={fieldLabel} htmlFor="diet-activity">
            How much do you move in a day?
          </label>
          <select
            id="diet-activity"
            className={d(fieldSelect)}
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            disabled={disabled}
          >
            <option value="sedentary">🪑 Little walk (desk, home most day)</option>
            <option value="light">🚶 Some walk (errands, light work)</option>
            <option value="moderate">🚲 Active most days (walk or gym a few times)</option>
            <option value="high">🏃 Hard training or heavy work most days</option>
          </select>
        </div>
        <div>
          <label className={fieldLabel} htmlFor="diet-diet">
            What do you eat?
          </label>
          <select
            id="diet-diet"
            className={d(fieldSelect)}
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
            disabled={disabled}
          >
            <option value="omnivore">🥚 All foods (meat, fish, egg ok)</option>
            <option value="vegetarian">🌱 Veg, no meat or fish, you choose egg or not in notes</option>
            <option value="vegan">🌿 Vegan (only plants)</option>
            <option value="halal">🕌 Halal style meat, no pork</option>
          </select>
        </div>
      </div>
      <div>
        <label className={fieldLabel} htmlFor="diet-allergies">
          Allergy or big food problem
        </label>
        <input
          id="diet-allergies"
          className={d(field)}
          value={allergies}
          onChange={(e) => setAllergies(e.target.value)}
          readOnly={disabled}
          placeholder="e.g. peanut, lactose, or type none"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={fieldLabel} htmlFor="diet-meals">
            Main eating times in a day
          </label>
          <select
            id="diet-meals"
            className={d(fieldSelect)}
            value={mealsPerDay}
            onChange={(e) => setMealsPerDay(e.target.value)}
            disabled={disabled}
          >
            <option value="2">2 big meals</option>
            <option value="3">3 meals (typical day)</option>
            <option value="4">4 small meals</option>
            <option value="5+">5 or more (small times)</option>
          </select>
        </div>
        <div>
          <label className={fieldLabel} htmlFor="diet-cooking">
            How often you cook at home
          </label>
          <select
            id="diet-cooking"
            className={d(fieldSelect)}
            value={cooking}
            onChange={(e) => setCooking(e.target.value)}
            disabled={disabled}
          >
            <option value="rarely">🥡 Rarely, order or tiffin a lot</option>
            <option value="sometimes">🍳 Some days I cook, some I don&apos;t</option>
            <option value="daily">🍲 Most days I cook or someone cooks at home</option>
          </select>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={fieldLabel} htmlFor="diet-budget">
            One week of grocery (rough)
          </label>
          <input
            id="diet-budget"
            className={d(field)}
            inputMode="decimal"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            readOnly={disabled}
            placeholder="Rough total for 7 days"
          />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="diet-currency">
            Money in
          </label>
          <select
            id="diet-currency"
            className={d(fieldSelect)}
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            disabled={disabled}
          >
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="AED">AED</option>
          </select>
        </div>
      </div>
      <div>
        <label className={fieldLabel} htmlFor="diet-kitchen">
          What you can use to cook
        </label>
        <select
          id="diet-kitchen"
          className={d(fieldSelect)}
          value={kitchen}
          onChange={(e) => setKitchen(e.target.value)}
          disabled={disabled}
        >
          <option value="microwave">🔌 Microwave or very light setup</option>
          <option value="basic">🍳 Gas and basic pots</option>
          <option value="full">🍱 Full kitchen, mixer, all basics</option>
        </select>
      </div>
      <div>
        <label className={fieldLabel} htmlFor="diet-dislikes">
          Food you do not want in the plan
        </label>
        <input
          id="diet-dislikes"
          className={d(field)}
          value={dislikes}
          onChange={(e) => setDislikes(e.target.value)}
          readOnly={disabled}
          placeholder="e.g. karela, very oily, or none"
        />
      </div>
      {afterFields}
    </div>
  );
}
