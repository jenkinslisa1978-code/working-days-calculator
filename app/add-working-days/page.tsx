import type { Metadata } from "next";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import WorkedExamples from "@/components/Content/WorkedExamples";
import UseCases from "@/components/Content/UseCases";
import { ADD_WORKING_DAYS_FAQS } from "@/lib/faqs";
import { addWorkingDays, parseISO } from "@/lib/workingDays";
import { formatLong } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const EW = { region: "england-and-wales" as const };
const SCOT = { region: "scotland" as const };

const EXAMPLES = [
  {
    title: "Probation review at 20 working days",
    scenario:
      "A new starter joins on Monday 6 July 2026 and HR sets a first review 20 working days in.",
    question: "When does the review fall?",
    answer: formatLong(addWorkingDays(parseISO("2026-07-06"), 20, EW)),
    working:
      "Twenty working days is four working weeks once weekends are removed. No bank holidays fall in this stretch in England & Wales, so it lands cleanly four weeks on.",
  },
  {
    title: "Same window, Scottish calendar",
    scenario:
      "The same 20-working-day count, but for a Glasgow office starting Monday 27 July 2026 — the Scottish Summer bank holiday (3 August) sits inside the window.",
    question: "When does the review fall?",
    answer: formatLong(addWorkingDays(parseISO("2026-07-27"), 20, SCOT)),
    working:
      "Switching to Scotland adds the early-August Summer holiday, which England & Wales does not observe until the end of the month — so the deadline shifts a day later than the English calendar would give.",
  },
  {
    title: "Subtract to find a notice start date",
    scenario:
      "A contractual step must complete by Friday 18 December 2026 and needs 7 working days' notice.",
    question: "What is the last day to serve notice?",
    answer: formatLong(addWorkingDays(parseISO("2026-12-18"), -7, EW)),
    working:
      "Counting back 7 working days steps over the intervening weekends to give the latest date notice can be served and still leave a full seven working days.",
  },
];

const USE_CASES = [
  {
    heading: "HR & employment",
    body: "Probation reviews, notice periods, and return-to-work dates are routinely set in working days so a weekend never silently shortens or extends them. Adding working days from a start date gives a defensible, consistent deadline for both employee and employer.",
  },
  {
    heading: "Legal practice",
    body: "Service of documents and responses to directions are usually counted in clear working days from the triggering event. Counting forward from the date of service — with the start day excluded — matches the way most rules and orders are drafted.",
  },
  {
    heading: "Payroll",
    body: "Cut-off-to-payment timetables, BACS lead times, and corrections to a pay run are easier to track in working days. Adding the bank's standard processing days to a submission date shows the true date funds will reach employees.",
  },
  {
    heading: "Project management",
    body: "Task durations on a programme are normally quoted in working days. Adding them to a start date — and subtracting to find the latest safe start — keeps a plan honest about the Easter, May, and Christmas clusters that compress delivery windows.",
  },
];

export const metadata: Metadata = {
  title: "Add Working Days to a Date — UK Calculator",
  description:
    "Add or subtract working days from any date with full UK bank holiday handling for England, Scotland, and Northern Ireland.",
  alternates: { canonical: "/add-working-days" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: `${SITE_NAME} — Add Working Days`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/add-working-days`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

export default function AddWorkingDaysPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Add Working Days to a Date
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Pick a start date and a number of working days. The calculator skips
          weekends and UK bank holidays and tells you where you land.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <AddSubtractCalculator />
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          How &ldquo;add working days&rdquo; is calculated
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            Adding N working days means counting forward N weekdays from the
            start date, skipping Saturday, Sunday, and any UK bank holiday
            applicable to the selected region. The start date itself is not
            counted, so adding one to a Friday produces the following Monday.
          </p>
          <p>
            Easter and Christmas are the two big clusters that push results
            further out than you might expect. Spring and August bank holidays
            also matter — three of the eight English bank holidays sit on
            Mondays, so a short add can absorb two non-working days back to back.
          </p>
          <p>
            Negative numbers count backwards. Subtracting one working day from a
            Monday gives the previous Friday (assuming neither is a bank
            holiday).
          </p>
        </div>
      </section>

      <WorkedExamples
        items={EXAMPLES}
        intro="Each answer below is produced by the calculator above — change the region and watch the Scottish example move."
      />

      <UseCases items={USE_CASES} />

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <FAQ items={ADD_WORKING_DAYS_FAQS} />
      </section>
    </>
  );
}
