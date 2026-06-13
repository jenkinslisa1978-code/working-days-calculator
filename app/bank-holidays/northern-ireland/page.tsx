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

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          The two extra holidays
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            St Patrick&rsquo;s Day on 17 March marks the patron saint of Ireland
            and is observed across Northern Ireland. The Battle of the Boyne, also
            known as Orangemen&rsquo;s Day, falls on 12 July and commemorates the
            1690 battle; it is a significant date in the Northern Ireland calendar
            and is marked by parades. Both are bank holidays in Northern Ireland
            only — neither is observed in England &amp; Wales or Scotland.
          </p>
          <p>
            Like the fixed-date holidays elsewhere, these two get a substitute day
            when they fall at a weekend. If 17 March or 12 July lands on a Saturday
            or Sunday, the bank holiday moves to the following Monday, and it is
            that substitute date that counts for pay and deadlines.
          </p>
          <p>
            Because Northern Ireland keeps the entire England &amp; Wales list —
            including Easter Monday, which Scotland drops — and then adds these
            two, it has the longest bank holiday calendar of the three UK regions,
            and correspondingly the fewest working days in a typical year.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What this means in practice
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            A contract governed by Northern Ireland law should be counted on the
            Northern Ireland calendar, and cross-border arrangements with the
            Republic of Ireland need particular care, since the two jurisdictions
            share some dates but not all. For payroll, the March and July dates
            sit outside the clusters that most UK-wide systems are tuned to, so
            they are easy to overlook when planning BACS submissions and pay runs
            for Northern Ireland staff.
          </p>
          <p>
            For the full picture, see our guides on{" "}
            <Link href="/guides/uk-bank-holidays-explained" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              UK bank holidays
            </Link>{" "}
            and{" "}
            <Link href="/guides/how-to-handle-bank-holidays-in-payroll" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              bank holidays in payroll
            </Link>
            . To count working days on the Northern Ireland calendar, choose it in
            the calculator below.
          </p>
        </div>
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
