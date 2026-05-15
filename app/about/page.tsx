import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_NAME} — what we calculate, where the bank holiday data comes from, and who we built this for.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        About {SITE_NAME}
      </h1>

      <div className="mt-6 space-y-4 text-slate-700">
        <p>
          This site exists to do one thing well: calculate working days in the
          UK. We add and subtract business days, count working days between
          dates, and answer common questions about UK bank holidays — including
          the regional differences between England &amp; Wales, Scotland, and
          Northern Ireland.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Why we built this
        </h2>
        <p>
          Most generalist date calculators are built for US audiences. They
          either ignore UK bank holidays altogether or treat the UK as a single
          calendar — which is wrong. Scotland has 2nd January and St
          Andrew&rsquo;s Day. Northern Ireland adds St Patrick&rsquo;s Day and
          Battle of the Boyne. Easter Monday is a holiday in two of the three
          regions, not all three. Anyone tracking contracts, notice periods,
          court deadlines, or payroll in the UK needs a calculator that gets
          this right.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Where the data comes from
        </h2>
        <p>
          Bank holiday dates are taken directly from the official{" "}
          <a
            href="https://www.gov.uk/bank-holidays.json"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            gov.uk bank holiday feed
          </a>
          . That includes substitute days (when a holiday falls at a weekend
          and is observed on the next Monday or Tuesday). The data is refreshed
          regularly; if you spot a discrepancy, please let us know.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          What we don&rsquo;t do
        </h2>
        <p>
          We are not a substitute for legal, financial, or tax advice. Working
          day calculations are correct for the bank holiday calendars published
          by gov.uk, but specific contracts may use a different definition of
          &ldquo;business day&rdquo; or apply different rules when a deadline
          falls at a weekend. Always check the document that governs your
          obligation.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Get in touch
        </h2>
        <p>
          Spot a bug, want a feature, or just want to say hello? Drop us a line
          via the{" "}
          <Link
            href="/contact"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            contact page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
