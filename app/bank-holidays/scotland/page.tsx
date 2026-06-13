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

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Why Scotland&rsquo;s calendar is different
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            The differences are rooted in Scottish custom and law. 2nd January
            reflects Hogmanay — the new-year celebration has long been a two-day
            affair in Scotland, and the extra day was kept when bank holidays
            were formalised. St Andrew&rsquo;s Day, marking Scotland&rsquo;s
            patron saint on 30 November, became a bank holiday under the St
            Andrew&rsquo;s Day Bank Holiday (Scotland) Act 2007, though employers
            are not obliged to give it as a day off any more than any other.
          </p>
          <p>
            The absence of Easter Monday and the early-August Summer holiday are
            the differences most likely to catch out anyone used to the England
            &amp; Wales calendar. A deadline counted in working days across early
            August can land a day earlier or later in Scotland than south of the
            border, simply because the Summer Monday sits at the start of the
            month rather than the end.
          </p>
          <p>
            On top of the national bank holidays, many Scottish towns and cities
            observe their own local holidays — spring and autumn holidays, trades
            fortnights, and the like. These are set locally, are not UK-wide bank
            holidays, and are not reflected in this calendar, so always check
            local arrangements where they matter to you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What this means in practice
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            If a contract is governed by Scots law, count its business-day
            obligations on the Scottish calendar — not the English one. The same
            goes for payroll: BACS and other payment cycles pause on Scottish bank
            holidays, and the early-January and early-August dates need to be
            built into pay-run timetables for Scottish staff. For a UK-wide
            workforce, the cleanest approach is to track each region separately
            rather than assume one calendar covers everyone.
          </p>
          <p>
            Our guides on{" "}
            <Link href="/guides/calculating-business-days-for-contracts" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              counting business days for contracts
            </Link>{" "}
            and{" "}
            <Link href="/guides/how-to-handle-bank-holidays-in-payroll" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              handling bank holidays in payroll
            </Link>{" "}
            go into the detail. To count working days on the Scottish calendar,
            pick Scotland in the calculator below.
          </p>
        </div>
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
