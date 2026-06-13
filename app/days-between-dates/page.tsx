import type { Metadata } from "next";
import BetweenDatesCalculator from "@/components/Calculator/BetweenDatesCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import WorkedExamples from "@/components/Content/WorkedExamples";
import UseCases from "@/components/Content/UseCases";
import { BETWEEN_DATES_FAQS } from "@/lib/faqs";
import { countWorkingDaysBetween, parseISO } from "@/lib/workingDays";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const EW = { region: "england-and-wales" as const };

function wd(startIso: string, endIso: string, inclusive = true): string {
  const n = countWorkingDaysBetween(parseISO(startIso), parseISO(endIso), {
    ...EW,
    inclusiveStart: inclusive,
    inclusiveEnd: inclusive,
  });
  return `${n} working day${n === 1 ? "" : "s"}`;
}

const EXAMPLES = [
  {
    title: "Working days in a two-week project window",
    scenario:
      "A sprint runs from Monday 11 May 2026 to Friday 22 May 2026, both days included.",
    question: "How many working days is that?",
    answer: wd("2026-05-11", "2026-05-22"),
    working:
      "Two full working weeks with no bank holidays in between — ten clear working days across the fortnight.",
  },
  {
    title: "A span across Easter",
    scenario:
      "Counting from Monday 30 March 2026 to Friday 10 April 2026 inclusive, with Good Friday (3 April) and Easter Monday (6 April) inside the range.",
    question: "How many working days fall in the range?",
    answer: wd("2026-03-30", "2026-04-10"),
    working:
      "The same ten weekdays would normally give ten working days, but the two Easter bank holidays drop it lower — exactly the gap the calculator surfaces.",
  },
  {
    title: "Clear days left until a deadline",
    scenario:
      "It is Monday 1 June 2026 and a filing is due on Tuesday 30 June 2026. You want the clear working days between the two, not counting today.",
    question: "How many working days are left?",
    answer: wd("2026-06-01", "2026-06-30", false),
    working:
      "With the inclusive toggle switched off, both ends are excluded so you see the working days genuinely available between now and the deadline.",
  },
];

const USE_CASES = [
  {
    heading: "HR & employment",
    body: "Measuring the working days in a block of annual leave, the gap between a disciplinary hearing and its outcome, or the elapsed working time on a grievance. Counting between two known dates avoids disputes about how long a process actually took.",
  },
  {
    heading: "Legal practice",
    body: "Checking whether a step was taken in time by counting the working days between service and response, or between an order and a deadline. The named bank holidays in the range make it clear why a count is lower than the raw weekday total.",
  },
  {
    heading: "Payroll",
    body: "Working out the working days in a part-month leaver or starter calculation, or the days between a pay cut-off and pay date. The weekend and bank-holiday breakdown helps reconcile pro-rata figures.",
  },
  {
    heading: "Project management",
    body: "Counting the real productive days between two milestones once weekends and bank holidays are stripped out — usually fewer than a calendar-day gap implies, and the difference is where schedules slip.",
  },
];

export const metadata: Metadata = {
  title: "Days Between Dates Calculator UK",
  description:
    "Count working days, weekends, calendar days, and bank holidays between any two UK dates. Regional bank holidays for England, Scotland, and Northern Ireland.",
  alternates: { canonical: "/days-between-dates" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: `${SITE_NAME} — Days Between Dates`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/days-between-dates`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

export default function DaysBetweenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Days Between Two Dates Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Count working days, weekends, calendar days, and bank holidays between
          any two UK dates.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <BetweenDatesCalculator />
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What this calculator counts
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            Pick a start date and an end date and the tool returns four numbers:
            total calendar days in the range, working days (Mon–Fri excluding
            bank holidays), weekend days, and bank holidays that fall on a
            weekday. It also lists each named bank holiday in the range.
          </p>
          <p>
            By default both end dates are included in the count — the natural
            reading of &ldquo;working days from Monday to Friday&rdquo; is five.
            Switch off the inclusive toggle for an exclusive count, useful when
            measuring the gap between dates rather than the span containing
            them.
          </p>
          <p>
            Like all calculators on this site, dates are evaluated in UTC so
            daylight-saving transitions never shift a result by one day. Regional
            bank holiday data comes from the official gov.uk feed.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          When to use this
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            Calculating notice period or probation end dates given two known
            anchors.
          </li>
          <li>
            Checking how many working days remain to a court or filing
            deadline.
          </li>
          <li>
            Tracking lead time on procurement and supply contracts that count in
            working days.
          </li>
          <li>
            Project planning — how many productive days really sit between two
            milestones after weekends and bank holidays are stripped out.
          </li>
        </ul>
      </section>

      <WorkedExamples
        items={EXAMPLES}
        intro="Worked through on the England & Wales calendar. Enter the same dates above to see the full calendar-day, weekend, and bank-holiday breakdown."
      />

      <UseCases items={USE_CASES} />

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <FAQ items={BETWEEN_DATES_FAQS} />
      </section>
    </>
  );
}
