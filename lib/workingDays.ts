import {
  isBankHoliday,
  getBankHolidaysInRange,
  type BankHoliday,
  type Region,
} from "./bankHolidays";

export type { Region } from "./bankHolidays";

export interface WorkingDayOptions {
  region: Region;
  /** Treat bank holidays as non-working days. Default true. */
  includeBankHolidays?: boolean;
  /** Treat Sat/Sun as working days. Default false (standard UK working week). */
  includeWeekends?: boolean;
}

const MS_PER_DAY = 86_400_000;

/* ------------------------------------------------------------------ */
/*  UTC date helpers — every public API uses UTC to avoid DST bugs.    */
/* ------------------------------------------------------------------ */

/** Parse YYYY-MM-DD as a UTC midnight Date. */
export function parseISO(iso: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error(`Invalid ISO date: ${iso}`);
  const [, y, mo, d] = m;
  const date = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d)));
  // Detect overflow (e.g. Feb 30 → Mar 2).
  if (
    date.getUTCFullYear() !== Number(y) ||
    date.getUTCMonth() !== Number(mo) - 1 ||
    date.getUTCDate() !== Number(d)
  ) {
    throw new Error(`Invalid calendar date: ${iso}`);
  }
  return date;
}

/** Format a Date as YYYY-MM-DD using its UTC fields. */
export function toISO(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

export function isWeekend(date: Date): boolean {
  const d = date.getUTCDay();
  return d === 0 || d === 6;
}

/* ------------------------------------------------------------------ */
/*  Core working-day logic                                             */
/* ------------------------------------------------------------------ */

export function isWorkingDay(date: Date, options: WorkingDayOptions): boolean {
  const { region, includeBankHolidays = true, includeWeekends = false } = options;
  if (!includeWeekends && isWeekend(date)) return false;
  if (includeBankHolidays && isBankHoliday(toISO(date), region)) return false;
  return true;
}

/**
 * Add `daysToAdd` working days to `startDate`.
 *
 * The result is the Nth working day after (or before, if negative) the start.
 * If `daysToAdd === 0` the start date is returned unchanged regardless of
 * whether it is itself a working day — callers wanting "next working day on
 * or after X" should use {@link nextWorkingDay}.
 */
export function addWorkingDays(
  startDate: Date,
  daysToAdd: number,
  options: WorkingDayOptions,
): Date {
  if (!Number.isFinite(daysToAdd) || !Number.isInteger(daysToAdd)) {
    throw new Error(`daysToAdd must be a finite integer, got ${daysToAdd}`);
  }
  if (daysToAdd === 0) return startDate;
  const direction = daysToAdd > 0 ? 1 : -1;
  let remaining = Math.abs(daysToAdd);
  let current = startDate;
  while (remaining > 0) {
    current = addDays(current, direction);
    if (isWorkingDay(current, options)) remaining--;
  }
  return current;
}

/** First working day on or after `date`. */
export function nextWorkingDay(date: Date, options: WorkingDayOptions): Date {
  let d = date;
  while (!isWorkingDay(d, options)) d = addDays(d, 1);
  return d;
}

/** First working day on or before `date`. */
export function previousWorkingDay(
  date: Date,
  options: WorkingDayOptions,
): Date {
  let d = date;
  while (!isWorkingDay(d, options)) d = addDays(d, -1);
  return d;
}

export interface BetweenOptions extends WorkingDayOptions {
  /** Include the start date in the count. Default true. */
  inclusiveStart?: boolean;
  /** Include the end date in the count. Default true. */
  inclusiveEnd?: boolean;
}

/**
 * Count working days between two dates.
 * Defaults are inclusive on both ends — the natural reading of
 * "how many working days from Monday to Friday" is five.
 * If `endDate` is before `startDate` the count is returned as a positive number.
 */
export function countWorkingDaysBetween(
  startDate: Date,
  endDate: Date,
  options: BetweenOptions,
): number {
  const { inclusiveStart = true, inclusiveEnd = true } = options;
  let from = startDate;
  let to = endDate;
  if (from.getTime() > to.getTime()) [from, to] = [to, from];
  let count = 0;
  let cur = from;
  let first = true;
  while (cur.getTime() <= to.getTime()) {
    const isEnd = cur.getTime() === to.getTime();
    const include =
      (!first || inclusiveStart) && (!isEnd || inclusiveEnd);
    if (include && isWorkingDay(cur, options)) count++;
    first = false;
    cur = addDays(cur, 1);
  }
  return count;
}

export function getWorkingDaysInRange(
  startDate: Date,
  endDate: Date,
  options: WorkingDayOptions,
): Date[] {
  const result: Date[] = [];
  let cur = startDate;
  const last = endDate.getTime();
  while (cur.getTime() <= last) {
    if (isWorkingDay(cur, options)) result.push(cur);
    cur = addDays(cur, 1);
  }
  return result;
}

/** Bank holidays in [startDate, endDate] as Date objects, with metadata. */
export function getBankHolidays(
  startDate: Date,
  endDate: Date,
  region: Region,
): { date: Date; name: string; substitute: boolean }[] {
  const raw: BankHoliday[] = getBankHolidaysInRange(
    toISO(startDate),
    toISO(endDate),
    region,
  );
  return raw.map((h) => ({
    date: parseISO(h.date),
    name: h.title,
    substitute: h.notes.toLowerCase().includes("substitute"),
  }));
}

/* ------------------------------------------------------------------ */
/*  Calendar helpers used by the year / month landing pages            */
/* ------------------------------------------------------------------ */

/** Total working days in a year for a region. */
export function workingDaysInYear(year: number, options: WorkingDayOptions): number {
  return countWorkingDaysBetween(
    parseISO(`${year}-01-01`),
    parseISO(`${year}-12-31`),
    options,
  );
}

/** Total working days in a month (1-12) for a region. */
export function workingDaysInMonth(
  year: number,
  month: number,
  options: WorkingDayOptions,
): number {
  if (month < 1 || month > 12) throw new Error(`Invalid month: ${month}`);
  const start = parseISO(
    `${year}-${String(month).padStart(2, "0")}-01`,
  );
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const end = parseISO(
    `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`,
  );
  return countWorkingDaysBetween(start, end, options);
}
