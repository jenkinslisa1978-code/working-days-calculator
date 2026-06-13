import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guides — Working Days, Bank Holidays & Payroll",
  description:
    "In-depth UK guides on bank holidays, counting business days for contracts, and handling bank holidays in payroll. Written for HR, payroll, legal, and project teams.",
  alternates: { canonical: "/guides" },
};

const GUIDES = [
  {
    href: "/guides/uk-bank-holidays-explained",
    title: "UK bank holidays explained",
    body: "What a bank holiday actually is in law, why the three UK regions differ, how substitute days work, and whether staff have a right to the day off or extra pay.",
  },
  {
    href: "/guides/calculating-business-days-for-contracts",
    title: "Calculating business days for contracts",
    body: "How 'business day' is defined in commercial agreements, how to count notice and cure periods correctly, and the drafting traps that move a deadline by a day.",
  },
  {
    href: "/guides/how-to-handle-bank-holidays-in-payroll",
    title: "How to handle bank holidays in payroll",
    body: "Bank holidays and the 5.6-week entitlement, pro-rata for part-timers, pay for working a bank holiday, and how BACS timetables shift around the holidays.",
  },
];

export default function GuidesIndex() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Guides
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Longer reads that go beyond the calculators — the rules behind UK
          working days, bank holidays, contracts, and payroll, written in plain
          English for the people who have to apply them.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <div className="grid grid-cols-1 gap-4">
          {GUIDES.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow"
            >
              <h2 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700">
                {g.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{g.body}</p>
              <span className="mt-3 inline-block text-sm font-medium text-blue-700">
                Read the guide →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Who these guides are for
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            The calculators on this site give you a date or a count in seconds.
            These guides explain the rules behind those numbers — the kind of
            thing you need when a deadline is contested, a payslip is queried, or
            a contract has to be read carefully rather than skimmed. They are
            written for the people who deal with this in their day job: HR and
            payroll teams, paralegals and solicitors, finance and accounts-payable
            staff, and project managers planning around the bank holiday clusters.
          </p>
          <p>
            Each guide sticks to plain English and concentrates on the practical
            question rather than the theory. Where the law or official guidance
            matters, we point to the primary source — principally{" "}
            <a
              href="https://www.gov.uk/bank-holidays"
              className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
              rel="external noopener"
            >
              gov.uk
            </a>{" "}
            and{" "}
            <a
              href="https://www.acas.org.uk/"
              className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
              rel="external noopener"
            >
              ACAS
            </a>{" "}
            — so you can check the position yourself rather than take our word for
            it. None of this is a substitute for professional advice on a specific
            case, but it should help you ask the right questions.
          </p>
          <p>
            We review the guides at least once a year, and sooner when the law or
            guidance they rely on changes — as it did for irregular-hours and
            part-year workers in April 2024. Each guide shows when it was last
            reviewed at the top.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Questions these guides answer
        </h2>
        <p className="mt-3 text-slate-700">
          Between them, the three guides cover the questions that come up again
          and again:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            Do staff have a legal right to take bank holidays off, or to extra
            pay for working them? (Short answer: no — it depends on the contract.)
          </li>
          <li>
            Why do England &amp; Wales, Scotland, and Northern Ireland have
            different numbers of working days in the same year?
          </li>
          <li>
            When a bank holiday falls at a weekend, which date actually counts —
            the original or the substitute Monday?
          </li>
          <li>
            How do you count a &ldquo;10 business day&rdquo; notice or cure period
            correctly, and does the first day count?
          </li>
          <li>
            Can bank holidays be included within the 5.6-week statutory holiday
            entitlement, and how does that work for part-timers?
          </li>
          <li>
            How should payroll move BACS submissions so salaries still land on
            time over Christmas and other holiday clusters?
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Prefer to just get an answer?
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            If you already know the rule and only need the date, head straight for
            the tools: the{" "}
            <Link href="/" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              working days calculator
            </Link>{" "}
            to add or subtract working days, the{" "}
            <Link href="/business-days-calculator" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              business days calculator
            </Link>{" "}
            for contract deadlines, the{" "}
            <Link href="/days-between-dates" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              days-between-dates tool
            </Link>
            , or the{" "}
            <Link href="/bank-holidays" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              bank holiday pages
            </Link>{" "}
            for the dates themselves. The guides are here for when the answer
            needs more than a number.
          </p>
        </div>
      </section>
    </>
  );
}
