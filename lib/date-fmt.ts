/** Parse YYYY-MM-DD as a local calendar date (avoids UTC off-by-one). */
export function parseIsoLocal(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/** Today in the user's browser, as YYYY-MM-DD. */
export function localTodayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** e.g. "Friday, Apr 25" — no timezone string, no raw ISO. */
export function friendlyDateFromIso(iso: string): string {
  return parseIsoLocal(iso).toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

/** First and last day of the 7-day plan window (7 days inclusive), e.g. "24 Apr 2026 to 30 Apr 2026". */
export function weekRangeFromStartIso(weekStartIso: string, locale = "en-IN"): string {
  const start = parseIsoLocal(weekStartIso);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  const opts: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  };
  return `${start.toLocaleDateString(locale, opts)} to ${end.toLocaleDateString(locale, opts)}`;
}

export function lastNDaysISO(n: number, end: Date = new Date()): string[] {
  const out: string[] = [];
  const d = new Date(end);
  d.setHours(12, 0, 0, 0);
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d);
    x.setDate(x.getDate() - i);
    const y = x.getFullYear();
    const m = String(x.getMonth() + 1).padStart(2, "0");
    const day = String(x.getDate()).padStart(2, "0");
    out.push(`${y}-${m}-${day}`);
  }
  return out;
}
