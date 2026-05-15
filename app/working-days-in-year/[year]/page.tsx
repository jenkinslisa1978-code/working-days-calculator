import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import { SUPPORTED_YEARS, isSupportedYear } from "@/lib/config";
import {
  REGIONS,
  REGION_LABEL,
  getBankHolidaysForYear,
  type Region,
} from "@/lib/bankHolidays";
import {
  workingDaysInMonth,
  workingDaysInYear,
} from "@/lib/workingDays";
import { MONTH_SLUGS, monthName } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ year: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_YEARS.map((year) => ({ year: String(year) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  const y = Number(year);
  const ewTotal = workingDaysInYear(y, { region: "england-and-wales" });
  return {
    title: `How Many Working Days in ${year}? (${ewTotal} in England & Wales)`,
    description: `Working days in ${year} for England & Wales, Scotland, and Northern Ireland. Monthly breakdown and full bank holiday list.`,
    alternates: { canonical: `/working-days-in-year/${year}` },
  };
}

export default async function YearPage({ params }: Props) {
  const { year } = await params;
  const y = Number(year);
  if (!isSupportedYear(y)) notFound();

  const regionTotals = REGIONS.map((region) => ({
    region,
    total: workingDaysInYear(y, { region }),
  }));

  const ewTotal = regionTotals.find((r) => r.region === "england-and-wales")!.total;

  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    return {
      month,
      slug: MONTH_SLUGS[i],
      name: monthName(month),
      perRegion: REGIONS.map((region) => ({
        region,
        wd: workingDaysInMonth(y, month, { region }),
      })),
    };
  });

  const APP_LD = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Working days in ${year}`,
    url: `${SITE_URL}/working-days-in-year/${year}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          How Many Working Days in {year}?
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          The full breakdown for England &amp; Wales, Scotland, and Northern
          Ireland.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-2 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Working days in {year}
          </p>
          <p className="mt-1 text-5xl font-bold tracking-tight text-blue-700 sm:text-6xl">
            {ewTotal}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            England &amp; Wales (Mon–Fri minus bank holidays)
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          By region
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {regionTotals.map((r) => (
            <div
              key={r.region}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-600">
                {REGION_LABEL[r.region]}
              </p>
              <p className="mt-1 text-3xl font-semibold text-slate-900">
                {r.total}
              </p>
              <p className="text-xs text-slate-500">working days</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Monthly breakdown
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3 text-left">Month</th>
                {REGIONS.map((r) => (
                  <th key={r} scope="col" className="px-4 py-3 text-right">
                    {REGION_LABEL[r]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {months.map((m) => (
                <tr key={m.month} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <Link
                      href={`/working-days-in-month/${y}/${m.slug}`}
                      className="font-medium text-slate-900 hover:text-blue-700"
                    >
                      {m.name}
                    </Link>
                  </td>
                  {m.perRegion.map((p) => (
                    <td
                      key={p.region}
                      className="px-4 py-3 text-right tabular-nums text-slate-700"
                    >
                      {p.wd}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t-2 border-slate-300 bg-slate-50 font-semibold">
                <td className="px-4 py-3">Total</td>
                {REGIONS.map((r) => {
                  const t = regionTotals.find((x) => x.region === r)!.total;
                  return (
                    <td key={r} className="px-4 py-3 text-right tabular-nums">
                      {t}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Bank holidays in {year}
        </h2>
        <p className="mt-2 text-slate-600">
          Hover or tap a month above to jump to its working-day breakdown. The
          full bank holiday list lives on{" "}
          <Link
            href={`/bank-holidays/${y}`}
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            our {year} bank holidays page
          </Link>
          .
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {REGIONS.map((region) => (
            <RegionHolidayList key={region} year={y} region={region} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Quick calculator
        </h2>
        <p className="mt-2 text-slate-600">
          Drop a date into the calculator below to count from {year} forwards or
          backwards.
        </p>
        <div className="mt-4">
          <AddSubtractCalculator />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Other years
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUPPORTED_YEARS.filter((other) => other !== y).map((other) => (
            <Link
              key={other}
              href={`/working-days-in-year/${other}`}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              Working days in {other}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function RegionHolidayList({ year, region }: { year: number; region: Region }) {
  const holidays = getBankHolidaysForYear(year, region);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-slate-900">
        {REGION_LABEL[region]}
      </h3>
      <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
        {holidays.map((h) => (
          <li key={`${h.title}-${h.date}`} className="flex justify-between gap-2">
            <span>{h.title}</span>
            <span className="tabular-nums text-slate-500">
              {h.date.slice(8, 10)}/{h.date.slice(5, 7)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
