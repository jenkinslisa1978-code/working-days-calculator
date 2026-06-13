// Derives unique, year-specific facts from the real bank holiday data so each
// /working-days-in-year/[year] page carries genuinely different prose rather
// than a templated paragraph. Everything here is computed, not hand-written,
// which keeps it accurate as the underlying gov.uk data is refreshed.

import {
  getBankHolidaysForYear,
  type Region,
} from "./bankHolidays";
import { countWorkingDaysBetween, parseISO, workingDaysInYear } from "./workingDays";
import { formatLong, formatWeekday, monthName } from "./format";

const WEEKDAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export interface QuarterCount {
  label: string;
  months: string;
  workingDays: number;
}

export interface YearInsights {
  year: number;
  ewTotal: number;
  /** Working-day total for the previous year, or null if out of data range. */
  prevTotal: number | null;
  prevYear: number;
  /** Difference vs previous year (this year minus last). */
  diffVsPrev: number | null;
  quarters: QuarterCount[];
  /** Quarter with the fewest working days. */
  shortestQuarter: QuarterCount;
  /** Quarter with the most working days. */
  longestQuarter: QuarterCount;
  /** Bank holidays that land on a Monday or Friday (three-day weekends). */
  longWeekends: { title: string; dayName: string; dateLabel: string }[];
  /** Good Friday / Easter Monday context. */
  easter: {
    goodFriday: string; // ISO
    easterMonday: string; // ISO
    goodFridayLong: string;
    /** "early", "mid", or "late" relative to the late-March–late-April window. */
    timing: "early" | "mid" | "late";
  } | null;
  /** Holidays whose observed date is a substitute (original fell at a weekend). */
  substitutes: { title: string; dateLabel: string }[];
  /** Number of the eight standard E&W holidays falling Mon–Fri "naturally". */
  totalHolidays: number;
}

function quarterCount(year: number, region: Region, fromMonth: number, toMonth: number): number {
  const start = parseISO(`${year}-${String(fromMonth).padStart(2, "0")}-01`);
  const lastDay = new Date(Date.UTC(year, toMonth, 0)).getUTCDate();
  const end = parseISO(`${year}-${String(toMonth).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`);
  return countWorkingDaysBetween(start, end, { region });
}

export function getYearInsights(year: number, region: Region = "england-and-wales"): YearInsights {
  const ewTotal = workingDaysInYear(year, { region });

  // Previous-year comparison — only meaningful while the data covers it.
  let prevTotal: number | null = null;
  try {
    const prev = getBankHolidaysForYear(year - 1, region);
    if (prev.length > 0) prevTotal = workingDaysInYear(year - 1, { region });
  } catch {
    prevTotal = null;
  }

  const quarters: QuarterCount[] = [
    { label: "Q1", months: "January–March", workingDays: quarterCount(year, region, 1, 3) },
    { label: "Q2", months: "April–June", workingDays: quarterCount(year, region, 4, 6) },
    { label: "Q3", months: "July–September", workingDays: quarterCount(year, region, 7, 9) },
    { label: "Q4", months: "October–December", workingDays: quarterCount(year, region, 10, 12) },
  ];
  const sorted = [...quarters].sort((a, b) => a.workingDays - b.workingDays);
  const shortestQuarter = sorted[0];
  const longestQuarter = sorted[sorted.length - 1];

  const holidays = getBankHolidaysForYear(year, region);

  const longWeekends = holidays
    .map((h) => ({ h, d: parseISO(h.date) }))
    .filter(({ d }) => d.getUTCDay() === 1 || d.getUTCDay() === 5)
    .map(({ h, d }) => ({
      title: h.title,
      dayName: WEEKDAY[d.getUTCDay()],
      dateLabel: `${d.getUTCDate()} ${monthName(d.getUTCMonth() + 1)}`,
    }));

  const substitutes = holidays
    .filter((h) => h.notes.toLowerCase().includes("substitute"))
    .map((h) => {
      const d = parseISO(h.date);
      return {
        title: h.title,
        dateLabel: `${formatWeekday(d)} ${d.getUTCDate()} ${monthName(d.getUTCMonth() + 1)}`,
      };
    });

  const gf = holidays.find((h) => h.title === "Good Friday");
  const em = holidays.find((h) => h.title === "Easter Monday");
  let easter: YearInsights["easter"] = null;
  if (gf) {
    const gfDate = parseISO(gf.date);
    // Good Friday ranges roughly 20 March – 23 April. Split into thirds.
    const ord = gfDate.getUTCMonth() === 2 ? gfDate.getUTCDate() : 31 + gfDate.getUTCDate();
    const timing: "early" | "mid" | "late" = ord <= 31 ? "early" : ord <= 42 ? "mid" : "late";
    easter = {
      goodFriday: gf.date,
      easterMonday: em ? em.date : "",
      goodFridayLong: formatLong(gfDate),
      timing,
    };
  }

  return {
    year,
    ewTotal,
    prevTotal,
    prevYear: year - 1,
    diffVsPrev: prevTotal === null ? null : ewTotal - prevTotal,
    quarters,
    shortestQuarter,
    longestQuarter,
    longWeekends,
    easter,
    substitutes,
    totalHolidays: holidays.length,
  };
}
