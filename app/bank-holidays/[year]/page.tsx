import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import HolidayTable from "@/components/BankHolidays/HolidayTable";
import AdSlot from "@/components/Layout/AdSlot";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import { SUPPORTED_YEARS, isSupportedYear } from "@/lib/config";
import {
  REGIONS,
  REGION_LABEL,
  getBankHolidaysForYear,
} from "@/lib/bankHolidays";
import { parseISO } from "@/lib/workingDays";

interface Props {
  params: Promise<{ year: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_YEARS.map((year) => ({ year: String(year) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  return {
    title: `UK Bank Holidays ${year}`,
    description: `Every UK bank holiday in ${year} for England & Wales, Scotland, and Northern Ireland, with substitute days flagged.`,
    alternates: { canonical: `/bank-holidays/${year}` },
  };
}

export default async function BankHolidaysYearPage({ params }: Props) {
  const { year } = await params;
  const y = Number(year);
  if (!isSupportedYear(y)) notFound();

  const byRegion = REGIONS.map((region) => ({
    region,
    holidays: getBankHolidaysForYear(y, region),
  }));

  // Event schema for each unique holiday across regions.
  const eventLd = byRegion.flatMap(({ region, holidays }) =>
    holidays.map((h) => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: h.title,
      startDate: h.date,
      endDate: h.date,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: REGION_LABEL[region],
        address: { "@type": "PostalAddress", addressCountry: "GB" },
      },
    })),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }}
      />
      <section className="mx-auto max-w-4xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          UK Bank Holidays {year}
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          The full list of {year} bank holidays for England &amp; Wales,
          Scotland, and Northern Ireland — sourced from gov.uk, with substitute
          days applied for weekend dates.
        </p>
        <nav aria-label="Region jump" className="mt-4 flex flex-wrap gap-2 text-sm">
          {REGIONS.map((r) => (
            <a
              key={r}
              href={`#${r}`}
              className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              {REGION_LABEL[r]}
            </a>
          ))}
        </nav>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-4xl px-4 py-2 sm:px-6">
        <div className="space-y-6">
          {byRegion.map(({ region, holidays }) => (
            <div key={region} id={region}>
              <HolidayTable region={region} holidays={holidays} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What happens if a bank holiday falls on a weekend?
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            When a bank holiday lands on a Saturday or Sunday, the day off in
            lieu — the &ldquo;substitute day&rdquo; — moves to the next Monday
            (or Tuesday if the Monday is already a bank holiday). The
            substitute day, not the original date, is the bank holiday for
            legal and contractual purposes.
          </p>
          <p>
            All substitute days on this page are flagged. The underlying data
            comes from the official gov.uk feed, which calculates substitutes
            authoritatively.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Long weekends in {year}
        </h2>
        <p className="mt-3 text-slate-700">{longWeekendCopy(y, byRegion)}</p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          How these dates affect working days and pay
        </h2>
        <div className="mt-3 space-y-3 text-slate-700">
          <p>
            Every bank holiday above that falls on a weekday removes a working
            day from the year for the region that observes it. That is why the
            three regions can have different working-day totals for {year}, and
            why a deadline counted in working days has to use the right regional
            calendar. Bank holidays are not, in themselves, a right to paid time
            off — whether staff get the day depends on their contract — but they
            do pause BACS and CHAPS payment processing, so pay runs and supplier
            payments scheduled around them need to be brought forward.
          </p>
          <p>
            To see the working-day count for {year} in full, visit the{" "}
            <Link
              href={`/working-days-in-year/${y}`}
              className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            >
              {year} working days breakdown
            </Link>
            . For the background to the rules, read{" "}
            <Link
              href="/guides/uk-bank-holidays-explained"
              className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            >
              UK bank holidays explained
            </Link>
            , or see{" "}
            <Link
              href="/guides/how-to-handle-bank-holidays-in-payroll"
              className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            >
              how to handle bank holidays in payroll
            </Link>{" "}
            for the payroll detail.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Quick working-day calculator
        </h2>
        <p className="mt-2 text-slate-600">
          Project a date around these bank holidays.
        </p>
        <div className="mt-4">
          <AddSubtractCalculator />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-12 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Other years
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUPPORTED_YEARS.filter((o) => o !== y).map((o) => (
            <Link
              key={o}
              href={`/bank-holidays/${o}`}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              Bank holidays {o}
            </Link>
          ))}
        </div>
      </section>

    </>
  );
}

function longWeekendCopy(
  year: number,
  byRegion: { region: string; holidays: { date: string; title: string }[] }[],
): string {
  // Find Mondays and Fridays — these create three-day weekends.
  const ew = byRegion.find((r) => r.region === "england-and-wales");
  if (!ew) return "";
  const longs = ew.holidays
    .map((h) => ({ h, d: parseISO(h.date) }))
    .filter(({ d }) => {
      const dow = d.getUTCDay();
      return dow === 1 || dow === 5;
    })
    .map(({ h, d }) => `${h.title} (${d.getUTCDay() === 5 ? "Fri" : "Mon"} ${h.date.slice(8, 10)}/${h.date.slice(5, 7)})`);
  if (longs.length === 0) {
    return `No bank holidays land on a Monday or Friday in England & Wales in ${year}.`;
  }
  return `In England & Wales, ${year} has ${longs.length} three-day weekend${longs.length === 1 ? "" : "s"}: ${longs.join(", ")}.`;
}
