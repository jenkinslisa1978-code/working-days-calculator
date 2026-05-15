"use client";

import { useEffect, useMemo, useState } from "react";
import {
  addWorkingDays,
  getBankHolidays,
  parseISO,
  toISO,
} from "@/lib/workingDays";
import { formatLong, formatShort } from "@/lib/format";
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

export default function AddSubtractCalculator() {
  const [region, setRegion] = useRegion();
  const [startISO, setStartISO] = useState<string>("");
  const [count, setCount] = useState<number>(5);
  const [includeBankHolidays, setIncludeBankHolidays] = useState(true);

  // Set today's date client-side to avoid SSR/CSR hydration mismatch.
  useEffect(() => {
    setStartISO(todayISO());
  }, []);

  const result = useMemo(() => {
    if (!startISO) return null;
    try {
      const start = parseISO(startISO);
      const end = addWorkingDays(start, count, {
        region,
        includeBankHolidays,
      });
      // Bank holidays between start and end (inclusive).
      const [lo, hi] = start <= end ? [start, end] : [end, start];
      const holidaysSkipped = includeBankHolidays
        ? getBankHolidays(lo, hi, region).filter((h) => {
            // Skip the start/end themselves only if user explicitly chose them.
            const iso = toISO(h.date);
            return iso !== toISO(start);
          })
        : [];
      return { start, end, holidaysSkipped };
    } catch (err) {
      return { error: (err as Error).message } as const;
    }
  }, [startISO, count, region, includeBankHolidays]);

  const inputBase =
    "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="start-date" className="text-sm font-medium text-slate-700">
            Start date
          </label>
          <input
            id="start-date"
            type="date"
            value={startISO}
            onChange={(e) => setStartISO(e.target.value)}
            className={inputBase}
            min="2019-01-01"
            max="2028-12-31"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="days-count" className="text-sm font-medium text-slate-700">
            Working days to add or subtract
          </label>
          <input
            id="days-count"
            type="number"
            inputMode="numeric"
            value={Number.isFinite(count) ? count : ""}
            onChange={(e) => setCount(parseInt(e.target.value, 10))}
            step={1}
            className={inputBase}
          />
          <p className="text-xs text-slate-500">
            Use a negative number to count backwards.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
        <RegionToggle value={region} onChange={setRegion} />
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={includeBankHolidays}
            onChange={(e) => setIncludeBankHolidays(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>Skip UK bank holidays (recommended)</span>
        </label>
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 rounded-xl bg-slate-50 p-4 sm:p-5"
      >
        {!result || !startISO ? (
          <p className="text-sm text-slate-500">Enter a date and a number of working days.</p>
        ) : "error" in result ? (
          <p className="text-sm text-rose-700">{result.error}</p>
        ) : (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Your date
            </p>
            <p className="mt-1 text-xl font-semibold text-slate-900 sm:text-2xl">
              {formatLong(result.end)}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              {count >= 0 ? `${count} working day${count === 1 ? "" : "s"} after ` : `${Math.abs(count)} working day${Math.abs(count) === 1 ? "" : "s"} before `}
              {formatShort(result.start)}
              {includeBankHolidays && result.holidaysSkipped.length > 0 && (
                <>
                  {" "}— skipped:{" "}
                  {result.holidaysSkipped
                    .map((h) => h.name + (h.substitute ? " (sub.)" : ""))
                    .join(", ")}
                  .
                </>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
