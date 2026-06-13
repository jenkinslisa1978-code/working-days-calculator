import type { Metadata } from "next";
import Link from "next/link";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import WorkedExamples from "@/components/Content/WorkedExamples";
import { HOMEPAGE_FAQS } from "@/lib/faqs";
import { addWorkingDays, parseISO } from "@/lib/workingDays";
import { formatLong } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const EW = { region: "england-and-wales" as const };

// Examples are computed with the same engine that runs the calculator, so the
// printed answers cannot drift away from the tool's actual output.
const HOMEPAGE_EXAMPLES = [
  {
    title: "Add 10 working days to a start date",
    scenario:
      "A task is handed over on Monday 16 March 2026 and the brief allows 10 working days to deliver.",
    question: "What is the delivery deadline?",
    answer: formatLong(addWorkingDays(parseISO("2026-03-16"), 10, EW)),
    working:
      "Counting starts the day after handover and skips the two weekends in the span. No bank holidays fall in this window, so 10 working days lands two clear weeks later.",
  },
  {
    title: "Count across the Easter cluster",
    scenario:
      "A request arrives on Tuesday 31 March 2026, with a 5-working-day turnaround. Good Friday (3 April) and Easter Monday (6 April) sit in the way.",
    question: "When is it due?",
    answer: formatLong(addWorkingDays(parseISO("2026-03-31"), 5, EW)),
    working:
      "Both Easter bank holidays are skipped along with the weekend, pushing the deadline noticeably further out than five calendar days would suggest.",
  },
  {
    title: "Work backwards from a fixed deadline",
    scenario:
      "A report must be filed by Friday 29 May 2026 and needs 8 working days of lead time.",
    question: "What is the latest day to start?",
    answer: formatLong(addWorkingDays(parseISO("2026-05-29"), -8, EW)),
    working:
      "Subtracting 8 working days steps back over the weekends and the Spring bank holiday (25 May) to show the last safe start date.",
  },
];

export const metadata: Metadata = {
  title: "Working Days Calculator UK | Add or Subtract Business Days",
  description:
    "Calculate UK working days. Add or subtract business days from any date, with bank holidays for England, Scotland, and Northern Ireland handled automatically.",
  alternates: { canonical: "/" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Working Days Calculator UK
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Add or subtract working days from any date. Accounts for UK bank
          holidays in England &amp; Wales, Scotland, and Northern Ireland.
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
          How this calculator works
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            A working day in the UK is any weekday — Monday to Friday — that is
            not also a public bank holiday. This is the calendar most contracts,
            employment notice periods, payment terms, and court deadlines run
            on.
          </p>
          <p>
            Bank holidays differ by region. England &amp; Wales observes eight,
            Scotland nine, and Northern Ireland ten. When a bank holiday falls
            at a weekend, gov.uk allocates a substitute day on the following
            Monday (or Tuesday) — this calculator applies those substitutes
            automatically.
          </p>
          <p>
            All calculations run in UTC to avoid daylight-saving edge cases. The
            underlying bank holiday data comes from the official{" "}
            <a
              href="https://www.gov.uk/bank-holidays"
              className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
              rel="external noopener"
            >
              gov.uk bank holidays feed
            </a>
            .
          </p>
        </div>
      </section>

      <WorkedExamples
        items={HOMEPAGE_EXAMPLES}
        intro="Three quick scenarios showing how the calculator handles weekends and bank holidays. Try them in the tool above."
      />

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Other calculators
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <CalcCard
            href="/days-between-dates"
            title="Days between two dates"
            body="Working days, weekends, and calendar days between any two UK dates."
          />
          <CalcCard
            href="/working-days-in-year/2026"
            title="How many working days in 2026?"
            body="Annual and monthly working day counts for every UK region."
          />
          <CalcCard
            href="/bank-holidays/2026"
            title="UK bank holidays 2026"
            body="Every bank holiday for E&W, Scotland, and Northern Ireland."
          />
          <CalcCard
            href="/business-days-calculator"
            title="Business days calculator"
            body="The same calculator, framed for contracts and payment terms."
          />
          <a
            href="https://holidaypaycalculator.co.uk"
            rel="external"
            className="group rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 transition hover:border-emerald-300 hover:shadow-sm"
          >
            <h3 className="text-base font-semibold text-slate-900 group-hover:text-emerald-700">
              Holiday pay calculator ↗
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Sister site for UK holiday entitlement and pay under the 2024
              regulations.
            </p>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Common use cases
        </h2>
        <div className="mt-4 space-y-4 text-slate-700">
          <UseCase
            heading="HR &amp; employment"
            body="Notice periods, probationary periods, return-to-work dates, and SLA tracking for employee relations cases. Notice periods running in working days protect both employee and employer from weekends silently extending the period."
          />
          <UseCase
            heading="Legal practice"
            body="Service of documents, deemed-served deadlines, and court directions almost always run in working days. Conveyancing exchanges and completions are tracked in working days when there are bank holidays in between."
          />
          <UseCase
            heading="Finance &amp; accounts payable"
            body="Net 30 working days is a common payment term. Bacs payments take three working days to clear, CHAPS settles same day. Use the calculator to project payment receipt dates and chase overdue invoices accurately."
          />
          <UseCase
            heading="Project management &amp; construction"
            body="Construction programmes typically work in working days. Plan around bank holidays, especially the Easter and August clusters where two long weekends can compress a sprint or trade window."
          />
          <UseCase
            heading="Public sector &amp; FOI"
            body="Freedom of Information requests run on 20 working days. Subject Access Requests under UK GDPR run on calendar days but practitioners often track both."
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <FAQ items={HOMEPAGE_FAQS} />
      </section>
    </>
  );
}

function CalcCard({
  href,
  title,
  body,
}: {
  href: string;
  title: string;
  body: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
    >
      <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700">
        {title}
      </h3>
      <p className="mt-1 text-sm text-slate-600">{body}</p>
    </Link>
  );
}

function UseCase({ heading, body }: { heading: string; body: string }) {
  return (
    <div>
      <h3
        className="text-base font-semibold text-slate-900"
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      <p className="mt-1" dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
