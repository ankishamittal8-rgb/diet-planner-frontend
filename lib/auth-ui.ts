/** Shared classes for auth + form-heavy app pages */
export const field =
  "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3.5 text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20";

/** Same as `field`; native select chevron preserved */
export const fieldSelect = field;

export const fieldLabel =
  "mb-2 block text-xs font-semibold uppercase tracking-wide text-stone-500";

export const primaryBtn =
  "inline-flex min-h-12 min-w-0 flex-1 items-center justify-center rounded-2xl bg-linear-to-r from-emerald-600 to-teal-600 px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:from-emerald-500 hover:to-teal-500 disabled:cursor-not-allowed disabled:opacity-50";

export const primaryBtnBlock = `${primaryBtn} w-full`;

export const secondaryBtn =
  "inline-flex min-h-12 min-w-0 flex-1 items-center justify-center rounded-2xl border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-800 shadow-sm transition hover:border-stone-300 hover:bg-stone-50";

export const secondaryBtnBlock = `${secondaryBtn} w-full`;
