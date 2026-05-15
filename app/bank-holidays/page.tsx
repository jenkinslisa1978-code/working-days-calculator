import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORTED_YEARS } from "@/lib/config";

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
    </>
  );
}
