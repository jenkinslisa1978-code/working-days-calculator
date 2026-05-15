import type { Metadata } from "next";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import { ADD_WORKING_DAYS_FAQS } from "@/lib/faqs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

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

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <FAQ items={ADD_WORKING_DAYS_FAQS} />
      </section>
    </>
  );
}
