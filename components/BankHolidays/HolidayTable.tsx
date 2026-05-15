import type { BankHoliday, Region } from "@/lib/bankHolidays";
import { REGION_LABEL } from "@/lib/bankHolidays";
import { formatLong, formatWeekday } from "@/lib/format";
import { parseISO } from "@/lib/workingDays";

interface Props {
  region: Region;
  holidays: BankHoliday[];
}

export default function HolidayTable({ region, holidays }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 py-3">
        <h3 className="text-base font-semibold text-slate-900">
          {REGION_LABEL[region]}
        </h3>
        <p className="text-xs text-slate-500">
          {holidays.length} bank holiday{holidays.length === 1 ? "" : "s"}
        </p>
      </div>
      <ul className="divide-y divide-slate-200 text-sm">
        {holidays.map((h) => {
          const d = parseISO(h.date);
          const isSub = h.notes.toLowerCase().includes("substitute");
          return (
            <li
              key={`${h.title}-${h.date}`}
              className="flex items-start justify-between gap-3 px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-900">{h.title}</p>
                <p className="text-xs text-slate-500">
                  {formatWeekday(d)}
                  {isSub && (
                    <span className="ml-2 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                      substitute day
                    </span>
                  )}
                </p>
              </div>
              <p className="shrink-0 text-right tabular-nums text-slate-700">
                {formatLong(d)}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
