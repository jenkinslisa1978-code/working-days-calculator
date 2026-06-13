import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import { SUPPORTED_YEARS } from "@/lib/config";

const ext = "text-blue-700 underline underline-offset-2 hover:text-blue-800";

export const metadata: Metadata = {
  title: "UK Bank Holidays",
  description:
    "UK bank holiday dates for England & Wales, Scotland, and Northern Ireland. Browse by year or region.",
  alternates: { canonical: "/bank-holidays" },
};

export default function BankHolidaysHub() {
  // We could redirect to the current year, but a hub page is friendlier for
  // search engines and gives users a single landing point for the topic.
  const now = new Date().getUTCFullYear();
  const currentYear = SUPPORTED_YEARS.includes(now as never)
    ? now
    : SUPPORTED_YEARS[SUPPORTED_YEARS.length - 1];
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          UK Bank Holidays
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Pick a year or jump straight to a region. Data is sourced from gov.uk
          and includes substitute days for weekend bank holidays.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-4 sm:px-6">
        <Link
          href={`/bank-holidays/${currentYear}`}
          className="block rounded-2xl border border-blue-200 bg-blue-50 p-5 transition hover:border-blue-300"
        >
          <p className="text-sm font-medium text-blue-700">This year</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            UK bank holidays {currentYear}
          </p>
          <p className="mt-1 text-sm text-slate-700">
            Full list for all three UK regions.
          </p>
        </Link>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          By year
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SUPPORTED_YEARS.map((y) => (
            <Link
              key={y}
              href={`/bank-holidays/${y}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-center font-medium text-slate-900 hover:border-blue-300 hover:text-blue-700"
            >
              {y}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          By region
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/bank-holidays/scotland"
            className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300"
          >
            <p className="font-semibold text-slate-900">Scotland</p>
            <p className="mt-1 text-sm text-slate-600">
              Includes 2nd January and St Andrew&rsquo;s Day; different Summer
              bank holiday.
            </p>
          </Link>
          <Link
            href="/bank-holidays/northern-ireland"
            className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300"
          >
            <p className="font-semibold text-slate-900">Northern Ireland</p>
            <p className="mt-1 text-sm text-slate-600">
              Adds St Patrick&rsquo;s Day and Battle of the Boyne to the E&amp;W
              calendar.
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          How UK bank holidays work
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            A bank holiday is a day the financial and commercial system treats as
            closed. The framework comes from the Banking and Financial Dealings
            Act 1971, which names the standard holidays and lets the government
            add one-off days — such as the 2022 Platinum Jubilee, the 2022 State
            Funeral, and the 2023 Coronation — by royal proclamation. It is not,
            despite the common assumption, an automatic right to a paid day off:
            whether you get the day depends on your employment contract.
          </p>
          <p>
            The UK does not run a single calendar. England &amp; Wales observes
            eight bank holidays in a normal year. Scotland swaps Easter Monday
            for 2nd January and St Andrew&rsquo;s Day, and moves the Summer
            holiday to the first Monday in August. Northern Ireland keeps the
            full England &amp; Wales list and adds St Patrick&rsquo;s Day and the
            Battle of the Boyne, giving it the most holidays of the three. For
            anyone counting deadlines or running payroll across the UK, that
            means the same year can produce three different working-day totals.
          </p>
          <p>
            When a fixed-date holiday — New Year&rsquo;s Day, Christmas Day, or
            Boxing Day — falls at a weekend, a substitute day is created on the
            next available weekday. The substitute, not the original date, is the
            one that counts for pay and contractual purposes, so it pays to check
            it. Every table on these pages flags substitute days, and the dates
            come straight from the official{" "}
            <a href="https://www.gov.uk/bank-holidays" className={ext} rel="external noopener">
              gov.uk bank holidays feed
            </a>
            .
          </p>
          <p>
            For the full background — the law, the regional differences, the
            substitute-day rule, and what bank holidays mean for time off and pay
            — read our guide,{" "}
            <Link href="/guides/uk-bank-holidays-explained" className={ext}>
              UK bank holidays explained
            </Link>
            . To count working days around any of these dates, use the{" "}
            <Link href="/" className={ext}>working days calculator</Link>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Using these pages
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            Each year page lists every bank holiday for all three regions side by
            side, with substitute days marked and the long weekends highlighted —
            useful when you are planning leave, deadlines, or a delivery
            programme. The region pages focus on Scotland and Northern Ireland,
            explaining how and why they differ from England &amp; Wales and
            listing their dates for the current year.
          </p>
          <p>
            If you only need a count rather than a list — how many working days in
            a month or a year, or how many lie between two dates — the{" "}
            <Link href="/working-days-in-year/2026" className={ext}>
              working-days-in-year pages
            </Link>{" "}
            and the{" "}
            <Link href="/days-between-dates" className={ext}>days-between-dates tool</Link>{" "}
            do the arithmetic for you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <FAQ
          items={[
            {
              q: "How many bank holidays are there in the UK?",
              a: "It depends on the region. England & Wales has eight in a normal year, Scotland has nine, and Northern Ireland has ten. One-off holidays proclaimed for national events can add to these in particular years.",
            },
            {
              q: "Are bank holidays the same across England, Scotland, Wales, and Northern Ireland?",
              a: "No. England and Wales share one calendar. Scotland adds 2nd January and St Andrew's Day, drops Easter Monday, and observes the Summer bank holiday in early August. Northern Ireland adds St Patrick's Day and the Battle of the Boyne to the England & Wales list.",
            },
            {
              q: "What happens when a bank holiday falls on a weekend?",
              a: "A substitute day is created on the next available weekday, usually the following Monday. The substitute day is the one that counts as the bank holiday for legal, payroll, and contractual purposes.",
            },
            {
              q: "Do I have a legal right to bank holidays off work?",
              a: "No. There is no automatic statutory right to take bank holidays off, and no automatic right to extra pay for working them. It depends entirely on your employment contract.",
            },
          ]}
          heading="UK bank holidays — FAQ"
        />
      </section>
    </>
  );
}
