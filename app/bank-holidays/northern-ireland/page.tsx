import type { Metadata } from "next";
import Link from "next/link";
import HolidayTable from "@/components/BankHolidays/HolidayTable";
import AdSlot from "@/components/Layout/AdSlot";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import { getBankHolidaysForYear } from "@/lib/bankHolidays";
import { SUPPORTED_YEARS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Bank Holidays Northern Ireland | Including St Patrick's Day",
  description:
    "Northern Ireland bank holidays for 2024–2028. Includes St Patrick's Day (17 March) and Battle of the Boyne (12 July) on top of the standard UK dates.",
  alternates: { canonical: "/bank-holidays/northern-ireland" },
};

export default function NIPage() {
  const now = new Date().getUTCFullYear();
  const currentYear = (SUPPORTED_YEARS as readonly number[]).includes(now)
    ? now
    : SUPPORTED_YEARS[SUPPORTED_YEARS.length - 1];

  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Northern Ireland Bank Holidays
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Northern Ireland observes the full England &amp; Wales bank holiday
          calendar plus two of its own — making it the most generous of the
          three UK calendars by holiday count.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What&rsquo;s different in Northern Ireland
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            <strong>St Patrick&rsquo;s Day (17 March)</strong> is a bank holiday
            in Northern Ireland only.
          </li>
          <li>
            <strong>Battle of the Boyne / Orangemen&rsquo;s Day (12 July)</strong>{" "}
            is a bank holiday in Northern Ireland only.
          </li>
          <li>
            All other UK bank holidays are observed, including Easter Monday and
            the Summer bank holiday on the last Monday of August.
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Northern Ireland bank holidays {currentYear}
        </h2>
        <div className="mt-4">
          <HolidayTable
            region="northern-ireland"
            holidays={getBankHolidaysForYear(currentYear, "northern-ireland")}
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
              href={`/bank-holidays/${y}#northern-ireland`}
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
        <div className="mt-4">
          <AddSubtractCalculator />
        </div>
      </section>
    </>
  );
}
