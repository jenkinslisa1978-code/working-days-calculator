// Plain-English date formatting helpers. UK locale, UTC throughout to match
// the calculation layer (everything in lib/workingDays.ts works in UTC).

const longFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const shortFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const dayMonthFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const weekdayFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  timeZone: "UTC",
});

export function formatLong(date: Date): string {
  // "Wednesday, 28 March 2026"
  const parts = longFormatter.formatToParts(date);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const rest = parts
    .filter((p) => p.type !== "weekday" && p.type !== "literal")
    .map((p) => p.value)
    .join(" ");
  return `${weekday}, ${rest}`;
}

export function formatShort(date: Date): string {
  return shortFormatter.format(date);
}

export function formatDayMonth(date: Date): string {
  return dayMonthFormatter.format(date);
}

export function formatWeekday(date: Date): string {
  return weekdayFormatter.format(date);
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const MONTH_SLUGS = MONTH_NAMES.map((m) => m.toLowerCase());

export function monthName(month: number): string {
  return MONTH_NAMES[month - 1];
}

export function monthFromSlug(slug: string): number | null {
  const idx = MONTH_SLUGS.indexOf(slug.toLowerCase());
  return idx === -1 ? null : idx + 1;
}
