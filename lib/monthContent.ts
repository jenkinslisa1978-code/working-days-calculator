// Per-month facts for /working-days-in-month/[year]/[month] pages, computed
// from the real calendar and bank holiday data so each of the 60 month pages
// carries its own substantive copy.

import { getBankHolidaysInRange, type Region } from "./bankHolidays";
import { parseISO, workingDaysInMonth } from "./workingDays";
import { formatWeekday, monthName } from "./format";

export interface MonthInsights {
  year: number;
  month: number;
  workingDays: number;
  totalDays: number;
  weekendDays: number;
  firstWeekday: string;
  lastWeekday: string;
  /** Bank holidays in the month for the region, with weekday names. */
  holidays: { title: string; dateLabel: string; dayName: string }[];
  /** Working days in the same month of the previous year (null if unavailable). */
  prevYearWorkingDays: number | null;
  /** "more", "fewer", or "the same" relative to last year. */
  vsPrevYear: "more" | "fewer" | "the same" | "unknown";
  /** Count of each weekday-of-month that is a Monday (payroll cut-off context). */
  mondays: number;
  /** Rank of this month among the year's 12 by working days (1 = fewest). */
  rankFewest: number;
  /** Total number of distinct working-day values that tie at the fewest. */
  isJointFewest: boolean;
  isJointMost: boolean;
  /** Per-region working-day totals for the month. */
  regionTotals: { region: Region; label: string; workingDays: number }[];
}

const REGION_LABELS: Record<Region, string> = {
  "england-and-wales": "England & Wales",
  scotland: "Scotland",
  "northern-ireland": "Northern Ireland",
};

function countWeekday(year: number, month: number, targetDow: number): number {
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  let n = 0;
  for (let d = 1; d <= lastDay; d++) {
    if (new Date(Date.UTC(year, month - 1, d)).getUTCDay() === targetDow) n++;
  }
  return n;
}

export function getMonthInsights(
  year: number,
  month: number,
  region: Region = "england-and-wales",
): MonthInsights {
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const startIso = `${year}-${String(month).padStart(2, "0")}-01`;
  const endIso = `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;

  const workingDays = workingDaysInMonth(year, month, { region });
  const first = parseISO(startIso);
  const last = parseISO(endIso);

  let weekendDays = 0;
  for (let d = 1; d <= lastDay; d++) {
    const dow = new Date(Date.UTC(year, month - 1, d)).getUTCDay();
    if (dow === 0 || dow === 6) weekendDays++;
  }

  const holidays = getBankHolidaysInRange(startIso, endIso, region).map((h) => {
    const d = parseISO(h.date);
    return {
      title: h.title,
      dateLabel: `${d.getUTCDate()} ${monthName(month)}`,
      dayName: formatWeekday(d),
    };
  });

  let prevYearWorkingDays: number | null = null;
  let vsPrevYear: MonthInsights["vsPrevYear"] = "unknown";
  try {
    prevYearWorkingDays = workingDaysInMonth(year - 1, month, { region });
    // Only trust the comparison if the previous year actually has data; a year
    // with no holidays loaded would still return a weekday-only count.
    if (getBankHolidaysInRange(`${year - 1}-01-01`, `${year - 1}-12-31`, region).length === 0) {
      prevYearWorkingDays = null;
    } else if (workingDays > prevYearWorkingDays) vsPrevYear = "more";
    else if (workingDays < prevYearWorkingDays) vsPrevYear = "fewer";
    else vsPrevYear = "the same";
  } catch {
    prevYearWorkingDays = null;
  }

  // Rank this month against the other eleven (E&W basis for a consistent scale).
  const yearMonths = Array.from({ length: 12 }, (_, i) =>
    workingDaysInMonth(year, i + 1, { region }),
  );
  const fewest = Math.min(...yearMonths);
  const most = Math.max(...yearMonths);
  const rankFewest =
    yearMonths.filter((v) => v < workingDays).length + 1;

  const regionTotals = (["england-and-wales", "scotland", "northern-ireland"] as Region[]).map(
    (r) => ({
      region: r,
      label: REGION_LABELS[r],
      workingDays: workingDaysInMonth(year, month, { region: r }),
    }),
  );

  return {
    year,
    month,
    workingDays,
    totalDays: lastDay,
    weekendDays,
    firstWeekday: formatWeekday(first),
    lastWeekday: formatWeekday(last),
    holidays,
    prevYearWorkingDays,
    vsPrevYear,
    mondays: countWeekday(year, month, 1),
    rankFewest,
    isJointFewest: workingDays === fewest,
    isJointMost: workingDays === most,
    regionTotals,
  };
}
