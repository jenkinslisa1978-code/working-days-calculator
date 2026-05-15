import type { Metadata } from "next";
import BetweenDatesCalculator from "@/components/Calculator/BetweenDatesCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import { BETWEEN_DATES_FAQS } from "@/lib/faqs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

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

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <FAQ items={BETWEEN_DATES_FAQS} />
      </section>
    </>
  );
}
