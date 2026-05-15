"use client";

import { REGIONS, REGION_LABEL, type Region } from "@/lib/bankHolidays";

interface Props {
  value: Region;
  onChange: (region: Region) => void;
  /** id used for the visually-hidden label / aria-describedby */
  idPrefix?: string;
}

export default function RegionToggle({ value, onChange, idPrefix = "region" }: Props) {
  return (
    <fieldset className="space-y-1">
      <legend className="text-sm font-medium text-slate-700">Region</legend>
      <div
        role="radiogroup"
        aria-label="Bank holiday region"
        className="inline-flex flex-wrap rounded-lg border border-slate-300 bg-slate-50 p-1"
      >
        {REGIONS.map((r) => {
          const selected = value === r;
          return (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={selected}
              id={`${idPrefix}-${r}`}
              onClick={() => onChange(r)}
              className={
                "rounded-md px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 " +
                (selected
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900")
              }
            >
              {REGION_LABEL[r]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
