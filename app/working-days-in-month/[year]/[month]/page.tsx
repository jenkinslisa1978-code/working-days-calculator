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
import { getMonthInsights } from "@/lib/monthContent";
import FAQ from "@/components/FAQ";
import { SITE_URL } from "@/lib/site";

const ORDINALS = [
  "",
  "fewest",
  "second-fewest",
  "third-fewest",
  "fourth-fewest",
  "fifth-fewest",
  "sixth-fewest",
  "sixth-most",
  "fifth-most",
  "fourth-most",
  "third-most",
  "second-most",
  "most",
];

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
  const insights = getMonthInsights(y, m);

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
          {monthName(m)} {y} at a glance
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            {monthName(m)} {y} has {insights.totalDays} calendar days, of which{" "}
            {insights.weekendDays} fall at the weekend. It opens on a{" "}
            {insights.firstWeekday} and closes on a {insights.lastWeekday}, and
            contains {insights.mondays} Mondays — useful to know if your payroll
            or reporting cut-off lands on a particular weekday.
          </p>

          {insights.holidays.length > 0 ? (
            <p>
              There {insights.holidays.length === 1 ? "is" : "are"}{" "}
              {insights.holidays.length} bank holiday
              {insights.holidays.length === 1 ? "" : "s"} in England &amp; Wales
              this month:{" "}
              {insights.holidays
                .map((h) => `${h.title} on ${h.dayName} ${h.dateLabel}`)
                .join(", ")}
              . {ewWd} working days remain once {insights.holidays.length === 1 ? "it is" : "these are"} removed
              along with the weekends.
            </p>
          ) : (
            <p>
              There are no bank holidays in {monthName(m)} {y} in England &amp;
              Wales, so the {ewWd} working days are simply every weekday in the
              month. Scotland or Northern Ireland may still differ — check the
              cards above.
            </p>
          )}

          {insights.prevYearWorkingDays !== null && insights.vsPrevYear !== "unknown" && (
            <p>
              {insights.vsPrevYear === "the same" ? (
                <>
                  {monthName(m)} {y} has the same number of working days as{" "}
                  {monthName(m)} {y - 1} ({insights.prevYearWorkingDays}).
                </>
              ) : (
                <>
                  That is {Math.abs(ewWd - insights.prevYearWorkingDays)}{" "}
                  {insights.vsPrevYear} working day
                  {Math.abs(ewWd - insights.prevYearWorkingDays) === 1 ? "" : "s"}{" "}
                  than {monthName(m)} {y - 1}, which had{" "}
                  {insights.prevYearWorkingDays}. The shift is down to which
                  weekday the month starts on and whether a movable holiday like
                  Easter lands inside it.
                </>
              )}
            </p>
          )}
          <p>
            Across the year, {monthName(m)} has the {ORDINALS[insights.rankFewest]}{" "}
            working days of any month in {y} in England &amp; Wales
            {insights.isJointFewest
              ? " — it is one of the lightest months, so build in extra slack for anything time-critical."
              : insights.isJointMost
                ? " — it is one of the fullest months, giving the most capacity before leave is booked."
                : "."}{" "}
            {insights.regionTotals[0].workingDays === insights.regionTotals[1].workingDays &&
            insights.regionTotals[0].workingDays === insights.regionTotals[2].workingDays
              ? `All three UK regions share the same total of ${insights.regionTotals[0].workingDays} working days this month.`
              : `The regions differ this month: ${insights.regionTotals
                  .map((r) => `${r.label} ${r.workingDays}`)
                  .join(", ")}.`}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Planning around {monthName(m)} {y}
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            For HR and payroll, the working-day count drives pro-rata pay for
            anyone starting or leaving part-way through {monthName(m)}, and the
            number of Mondays affects weekly-paid staff and any cut-off tied to
            the start of the week. For project and finance teams, it sets the
            realistic capacity for the month before leave is even taken into
            account.
          </p>
          <p>
            Working days are counted Monday to Friday, excluding the bank
            holidays shown above for the region you choose. Scotland and Northern
            Ireland carry extra holidays — Scotland&rsquo;s 2nd January, St
            Andrew&rsquo;s Day, and an early-August Summer holiday; Northern
            Ireland&rsquo;s St Patrick&rsquo;s Day and Battle of the Boyne — so a
            UK-wide team can have three different figures for the same month.
            Use the calculator below to count forwards or backwards from any date
            in {monthName(m)} {y}.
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

      <section className="mx-auto max-w-3xl px-4 pb-2 sm:px-6">
        <FAQ
          items={[
            {
              q: `How many working days are in ${monthName(m)} ${y}?`,
              a: `${monthName(m)} ${y} has ${ewWd} working days in England & Wales — every weekday (Monday to Friday) in the month, minus any bank holidays. Scotland has ${insights.regionTotals[1].workingDays} and Northern Ireland ${insights.regionTotals[2].workingDays}, because they observe a different set of bank holidays.`,
            },
            {
              q: `How many weekdays and weekend days are in ${monthName(m)} ${y}?`,
              a: `There are ${insights.totalDays} days in total, of which ${insights.weekendDays} fall at the weekend. The month starts on a ${insights.firstWeekday} and ends on a ${insights.lastWeekday}.`,
            },
            {
              q: `Does ${monthName(m)} have any bank holidays in ${y}?`,
              a:
                insights.holidays.length > 0
                  ? `Yes — ${insights.holidays
                      .map((h) => `${h.title} (${h.dayName} ${h.dateLabel})`)
                      .join(", ")} in England & Wales. These are excluded from the working-day count.`
                  : `No. There are no bank holidays in ${monthName(m)} ${y} in England & Wales, so the working days are simply every weekday in the month.`,
            },
            {
              q: `How do I count working days from a date in ${monthName(m)} ${y}?`,
              a: `Use the calculator on this page: enter your start date, type the number of working days to add or subtract, and choose your region. It skips weekends and the correct regional bank holidays automatically.`,
            },
          ]}
          heading={`${monthName(m)} ${y} — working days FAQ`}
        />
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
