import type { Metadata } from "next";
import Link from "next/link";
import HolidayTable from "@/components/BankHolidays/HolidayTable";
import AdSlot from "@/components/Layout/AdSlot";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import { getBankHolidaysForYear } from "@/lib/bankHolidays";
import { SUPPORTED_YEARS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Bank Holidays Scotland | Dates & Differences from England",
  description:
    "Scottish bank holidays for 2024–2028 with substitute days. Includes 2nd January and St Andrew's Day, and the early-August Summer bank holiday.",
  alternates: { canonical: "/bank-holidays/scotland" },
};

export default function ScotlandPage() {
  const now = new Date().getUTCFullYear();
  const currentYear = (SUPPORTED_YEARS as readonly number[]).includes(now)
    ? now
    : SUPPORTED_YEARS[SUPPORTED_YEARS.length - 1];

  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Scotland Bank Holidays
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Scotland&rsquo;s bank holiday calendar differs from England &amp;
          Wales in three important ways. If you&rsquo;re working under Scottish
          law or with a Scottish business, you need the right calendar.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          How Scotland differs
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            <strong>2nd January</strong> is a bank holiday in Scotland but not in
            England &amp; Wales.
          </li>
          <li>
            <strong>St Andrew&rsquo;s Day (30 November)</strong> is a Scottish
            bank holiday.
          </li>
          <li>
            <strong>Easter Monday is not</strong> a bank holiday in Scotland.
          </li>
          <li>
            The <strong>Summer bank holiday</strong> in Scotland is the{" "}
            <strong>first Monday of August</strong> — not the last Monday as in
            England &amp; Wales.
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Scotland bank holidays {currentYear}
        </h2>
        <div className="mt-4">
          <HolidayTable
            region="scotland"
            holidays={getBankHolidaysForYear(currentYear, "scotland")}
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Browse other years
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUPPORTED_YEARS.map((y) => (
            <Link
              key={y}
              href={`/bank-holidays/${y}#scotland`}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              {y}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Calculator
        </h2>
        <p className="mt-2 text-slate-600">
          The calculator below defaults to your last-used region — pick Scotland
          if it isn&rsquo;t already selected.
        </p>
        <div className="mt-4">
          <AddSubtractCalculator />
        </div>
      </section>
    </>
  );
}
