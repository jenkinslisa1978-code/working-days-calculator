import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import { SUPPORTED_YEARS, isSupportedYear } from "@/lib/config";
import {
  REGIONS,
  REGION_LABEL,
  getBankHolidaysInRange,
} from "@/lib/bankHolidays";
import { workingDaysInMonth } from "@/lib/workingDays";
import { MONTH_SLUGS, monthFromSlug, monthName } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ year: string; month: string }>;
}

export function generateStaticParams() {
  const out: { year: string; month: string }[] = [];
  for (const y of SUPPORTED_YEARS) {
    for (const slug of MONTH_SLUGS) {
      out.push({ year: String(y), month: slug });
    }
  }
  return out;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, month } = await params;
  const m = monthFromSlug(month);
  if (!m) return {};
  const total = workingDaysInMonth(Number(year), m, { region: "england-and-wales" });
  return {
    title: `Working Days in ${monthName(m)} ${year} (${total} in England & Wales)`,
    description: `How many working days in ${monthName(m)} ${year} across UK regions, plus bank holidays for that month.`,
    alternates: { canonical: `/working-days-in-month/${year}/${month}` },
  };
}

export default async function MonthPage({ params }: Props) {
  const { year, month } = await params;
  const y = Number(year);
  const m = monthFromSlug(month);
  if (!isSupportedYear(y) || !m) notFound();

  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const startIso = `${y}-${String(m).padStart(2, "0")}-01`;
  const endIso = `${y}-${String(m).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;

  const regionData = REGIONS.map((region) => ({
    region,
    wd: workingDaysInMonth(y, m, { region }),
    holidays: getBankHolidaysInRange(startIso, endIso, region),
  }));

  const ewWd = regionData.find((r) => r.region === "england-and-wales")!.wd;

  const APP_LD = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Working days in ${monthName(m)} ${y}`,
    url: `${SITE_URL}/working-days-in-month/${y}/${month}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Working Days in {monthName(m)} {y}
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          England &amp; Wales has{" "}
          <span className="font-semibold text-slate-900">{ewWd}</span> working
          days this month.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-2 sm:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {regionData.map((r) => (
            <div
              key={r.region}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-600">
                {REGION_LABEL[r.region]}
              </p>
              <p className="mt-1 text-3xl font-semibold text-slate-900">
                {r.wd}
              </p>
              <p className="text-xs text-slate-500">working days</p>
              {r.holidays.length > 0 && (
                <ul className="mt-3 space-y-1 text-xs text-slate-600">
                  {r.holidays.map((h) => (
                    <li key={h.date}>
                      <span className="tabular-nums">{h.date.slice(8, 10)}</span>{" "}
                      — {h.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          How it&rsquo;s calculated
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            We count every weekday in {monthName(m)} {y} and subtract weekends
            and any UK bank holidays for the selected region. For{" "}
            {monthName(m)} {y} that gives the totals above.
          </p>
          <p>
            Bank holidays vary by region — Scotland and Northern Ireland have
            extra holidays that England &amp; Wales does not, and the Summer
            bank holiday falls on a different Monday in Scotland.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Quick calculator
        </h2>
        <div className="mt-3">
          <AddSubtractCalculator />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Other months in {y}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {MONTH_SLUGS.filter((s, i) => i + 1 !== m).map((slug) => {
            const idx = MONTH_SLUGS.indexOf(slug);
            return (
              <Link
                key={slug}
                href={`/working-days-in-month/${y}/${slug}`}
                className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-blue-300 hover:text-blue-700"
              >
                {monthName(idx + 1)}
              </Link>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-slate-600">
          See the{" "}
          <Link
            href={`/working-days-in-year/${y}`}
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            full {y} working-day breakdown
          </Link>
          .
        </p>
      </section>
    </>
  );
}
