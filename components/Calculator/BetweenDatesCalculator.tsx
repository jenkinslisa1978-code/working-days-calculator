"use client";

import { useEffect, useMemo, useState } from "react";
import {
  countWorkingDaysBetween,
  getBankHolidays,
  isWeekend,
  parseISO,
  toISO,
} from "@/lib/workingDays";
import { formatShort } from "@/lib/format";
import RegionToggle from "./RegionToggle";
import { useRegion } from "./useRegion";

function todayISO(): string {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  )
    .toISOString()
    .slice(0, 10);
}

export default function BetweenDatesCalculator() {
  const [region, setRegion] = useRegion();
  const [startISO, setStartISO] = useState<string>("");
  const [endISO, setEndISO] = useState<string>("");
  const [inclusive, setInclusive] = useState(true);

  useEffect(() => {
    const t = todayISO();
    setStartISO(t);
    // default end = 30 calendar days later
    const start = parseISO(t);
    const end = new Date(start.getTime() + 30 * 86_400_000);
    setEndISO(toISO(end));
  }, []);

  const result = useMemo(() => {
    if (!startISO || !endISO) return null;
    try {
      const start = parseISO(startISO);
      const end = parseISO(endISO);
      const [lo, hi] = start <= end ? [start, end] : [end, start];
      const totalCalendar =
        Math.round((hi.getTime() - lo.getTime()) / 86_400_000) + (inclusive ? 1 : 0);

      const working = countWorkingDaysBetween(start, end, {
        region,
        inclusiveStart: inclusive,
        inclusiveEnd: inclusive,
      });

      // Count weekends and bank holidays in the range for the breakdown.
      let weekends = 0;
      let cur = new Date(lo);
      const last = hi.getTime();
      while (cur.getTime() <= last) {
        if (isWeekend(cur)) weekends++;
        cur = new Date(cur.getTime() + 86_400_000);
      }
      const holidays = getBankHolidays(lo, hi, region);
      const bankHolidaysOnWeekdays = holidays.filter(
        (h) => !isWeekend(h.date),
      ).length;

      return {
        totalCalendar,
        working,
        weekends,
        bankHolidaysOnWeekdays,
        holidays,
      };
    } catch (err) {
      return { error: (err as Error).message } as const;
    }
  }, [startISO, endISO, region, inclusive]);

  const inputBase =
    "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="between-start" className="text-sm font-medium text-slate-700">
            Start date
          </label>
          <input
            id="between-start"
            type="date"
            value={startISO}
            onChange={(e) => setStartISO(e.target.value)}
            className={inputBase}
            min="2019-01-01"
            max="2028-12-31"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="between-end" className="text-sm font-medium text-slate-700">
            End date
          </label>
          <input
            id="between-end"
            type="date"
            value={endISO}
            onChange={(e) => setEndISO(e.target.value)}
            className={inputBase}
            min="2019-01-01"
            max="2028-12-31"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
        <RegionToggle value={region} onChange={setRegion} />
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={inclusive}
            onChange={(e) => setInclusive(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>Include both start and end dates in the count</span>
        </label>
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 rounded-xl bg-slate-50 p-4 sm:p-5"
      >
        {!result ? (
          <p className="text-sm text-slate-500">Pick two dates.</p>
        ) : "error" in result ? (
          <p className="text-sm text-rose-700">{result.error}</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Working days" value={result.working} highlight />
            <Stat label="Calendar days" value={result.totalCalendar} />
            <Stat label="Weekend days" value={result.weekends} />
            <Stat label="Bank holidays" value={result.bankHolidaysOnWeekdays} />
            {result.holidays.length > 0 && (
              <p className="col-span-full mt-2 text-sm text-slate-600">
                Bank holidays in range:{" "}
                {result.holidays
                  .map((h) => `${h.name} (${formatShort(h.date)})`)
                  .join(", ")}
                .
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p
        className={
          highlight
            ? "text-2xl font-semibold text-blue-700 sm:text-3xl"
            : "text-xl font-semibold text-slate-900"
        }
      >
        {value}
      </p>
    </div>
  );
}
