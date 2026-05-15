import type { Metadata } from "next";
import AddSubtractCalculator from "@/components/Calculator/AddSubtractCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import { BUSINESS_DAYS_FAQS } from "@/lib/faqs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business Days Calculator UK | Net 30 & Contract Deadlines",
  description:
    "Add or subtract UK business days from any date. For Net 30 payment terms, contract deadlines, and B2B service-level agreements — bank holiday aware.",
  alternates: { canonical: "/business-days-calculator" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: `${SITE_NAME} — Business Days`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/business-days-calculator`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

export default function BusinessDaysPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Business Days Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Add or subtract UK business days from any date. Built for contract
          deadlines, payment terms, and commercial service levels — bank holiday
          aware across England &amp; Wales, Scotland, and Northern Ireland.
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
          Using business days in contracts
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            UK commercial contracts almost always specify obligations in
            business days rather than calendar days. Net 30 payment terms,
            notice periods, and cure periods exclude weekends and bank holidays
            so that no party is forced to act on a day the banks, courts, and
            most businesses are closed.
          </p>
          <p>
            The applicable bank holiday calendar follows the governing law of
            the contract. A contract under Scottish law uses Scottish bank
            holidays (with 2nd January and St Andrew's Day, no Easter Monday). A
            cross-border or Northern Ireland deal may need its own calendar.
            Pick the matching region on the calculator above.
          </p>
          <p>
            If a deadline still falls on a non-business day, most contracts
            include a clause that rolls the date forward to the next business
            day. A few roll it back. Check the wording — &ldquo;next&rdquo; vs
            &ldquo;preceding&rdquo; matters.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Typical commercial use cases
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            <strong>Net 30 business days:</strong> the payment date 30 business
            days after the invoice date — usually around six calendar weeks.
          </li>
          <li>
            <strong>Notice of breach &amp; cure periods:</strong> e.g. &ldquo;10
            business days to cure&rdquo; — calculate the cure deadline from the
            date of notice.
          </li>
          <li>
            <strong>Long stop dates:</strong> deadlines in M&amp;A transactions
            often expressed in business days from signing.
          </li>
          <li>
            <strong>Service level agreements:</strong> response and resolution
            times are commonly measured in business days, not 24×7 clock time.
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <FAQ items={BUSINESS_DAYS_FAQS} />
      </section>
    </>
  );
}
