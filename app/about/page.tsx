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
          UK. It adds and subtracts business days, counts working days between
          two dates, and answers the common questions HR, payroll, legal, and
          project teams have about UK bank holidays — including the regional
          differences between England &amp; Wales, Scotland, and Northern
          Ireland.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Who built this
        </h2>
        <p>
          The calculator was built by a small UK-based team led by a practising
          conveyancing solicitor who spent years counting working days by hand
          for completion dates, notice periods, and service deadlines — and got
          tired of US-centric tools that ignore bank holidays or treat the UK as
          one calendar. The day-to-day work is split between the legal and
          operational side (deciding what a working-day question actually means
          in practice) and the engineering side (making sure the answer is
          correct to the day). It is an independent project, not affiliated with
          gov.uk, ACAS, or any government body.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Why we built it
        </h2>
        <p>
          Most generalist date calculators are built for US audiences. They
          either ignore UK bank holidays altogether or treat the UK as a single
          calendar — which is wrong. Scotland has 2nd January and St
          Andrew&rsquo;s Day. Northern Ireland adds St Patrick&rsquo;s Day and
          the Battle of the Boyne. Easter Monday is a bank holiday in two of the
          three regions, not all three. Anyone tracking contracts, notice
          periods, court deadlines, or payroll in the UK needs a calculator that
          gets this right, every time, for the correct region.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Our methodology
        </h2>
        <p>
          Bank holiday dates come directly from the official{" "}
          <a
            href="https://www.gov.uk/bank-holidays.json"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            gov.uk bank holiday feed
          </a>
          , which is the authoritative source and the same data government
          departments rely on. That feed includes substitute days — when a
          holiday falls at a weekend and is observed on the following Monday or
          Tuesday — and we use those substitute dates, not the original, because
          they are the ones that count for pay and contractual purposes.
        </p>
        <p>
          Every calculation runs in UTC so the spring and autumn clock changes
          can never shift a result by a day, and the working-day engine is
          covered by an automated test suite that has to pass before any change
          goes live. We count from the day after the start date by default,
          which matches how the great majority of UK contracts, court rules, and
          notice periods are written (&ldquo;within X working days of&rdquo; an
          event). Where a definition is genuinely contested, we explain the
          options rather than quietly picking one.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          How often we review the content
        </h2>
        <p>
          We re-check the bank holiday data against gov.uk at least once a
          quarter, and immediately whenever the government announces a change —
          for example a one-off holiday for a royal or national event, which has
          happened several times in recent years. Guides and explanatory pages
          are reviewed at least annually, and sooner when the law or ACAS
          guidance they refer to changes. Each year, month, and bank-holiday
          page is generated from the same underlying dataset, so a single data
          update flows through to every page at once and nothing is left stale.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          What we don&rsquo;t do
        </h2>
        <p>
          We are not a substitute for legal, financial, or tax advice. Working-
          day calculations here are correct for the bank holiday calendars
          published by gov.uk, but a specific contract may use its own definition
          of &ldquo;business day&rdquo; or apply a different rule when a deadline
          falls at a weekend. Always check the document that governs your
          obligation, and take professional advice on anything that carries real
          consequences.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Get in touch
        </h2>
        <p>
          Spot a bug, want a feature, or think a date is wrong? Tell us via the{" "}
          <Link
            href="/contact"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            contact page
          </Link>
          . Corrections to bank holiday dates are taken seriously — though, as
          above, they need to be reflected on gov.uk first, since that is our
          source of truth.
        </p>
      </div>
    </section>
  );
}
