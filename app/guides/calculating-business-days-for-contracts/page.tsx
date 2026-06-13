import type { Metadata } from "next";
import Link from "next/link";
import GuideLayout, {
  GuideHeading,
  GuideSubheading,
  type TocItem,
} from "@/components/Content/GuideLayout";

const PATH = "/guides/calculating-business-days-for-contracts";

export const metadata: Metadata = {
  title: "Calculating Business Days for Contracts",
  description:
    "How 'business day' is defined in UK contracts, how to count notice, cure, and long-stop periods correctly, and the drafting traps that move a deadline by a day.",
  alternates: { canonical: PATH },
};

const TOC: TocItem[] = [
  { id: "why", label: "Why contracts count in business days" },
  { id: "definition", label: "How a business day is defined" },
  { id: "counting", label: "The counting method" },
  { id: "examples", label: "Worked examples" },
  { id: "rollover", label: "When a deadline lands on a non-business day" },
  { id: "region", label: "Governing law and the right calendar" },
  { id: "service", label: "Service and deemed receipt" },
  { id: "traps", label: "Common traps" },
  { id: "checklist", label: "A practical checklist" },
];

const ext = "text-blue-700 underline underline-offset-2 hover:text-blue-800";

export default function Guide() {
  return (
    <GuideLayout
      title="Calculating business days for contracts"
      description="Getting a contractual deadline right means reading the definition, counting from the correct day, and knowing what happens when the date lands on a weekend or bank holiday."
      path={PATH}
      reviewed="13 June 2026"
      toc={TOC}
    >
      <p>{"Most commercial disputes about deadlines are not about whether a party acted — they are about whether it acted in time. And \"in time\" almost always comes down to how you count business days. Get the definition, the starting point, or the rollover rule wrong and a notice that felt comfortably early can turn out to be a day late. This guide walks through how to count business days for UK contracts so the answer holds up."}</p>

      <GuideHeading id="why">Why contracts count in business days</GuideHeading>
      <p>{"Commercial agreements express obligations in business days rather than calendar days for a simple reason: no party should be forced to perform on a day when banks, courts, and counterparties are closed. A payment due \"within 5 days\" could fall on a Sunday; a payment due \"within 5 business days\" cannot. Counting in business days builds the weekends and bank holidays into the deadline from the start, so the date that lands is one on which the obligation can actually be met."}</p>
      <p>{"The same logic runs through notice periods, cure periods, conditions-precedent deadlines, option windows, and long-stop dates. Wherever a contract sets a clock running, it usually runs in business days."}</p>

      <GuideHeading id="definition">How a business day is defined</GuideHeading>
      <p>{"Never assume what \"business day\" means — read the definition. A well-drafted contract defines it explicitly, and the wording varies more than people expect. A typical clause reads something like:"}</p>
      <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm italic text-slate-700">
        {"\"Business Day means a day other than a Saturday, Sunday or public holiday in England on which banks are open for general business in London.\""}
      </p>
      <p>{"Three things in that definition do real work. First, it excludes Saturdays and Sundays. Second, it excludes public holidays — but only in a named place, here England. Third, it ties the test to banks being open in London. Change the named region and you change the calendar: a contract that refers to public holidays in Scotland will treat 2nd January and St Andrew's Day as non-business days, and will not treat Easter Monday as one."}</p>
      <p>{"If the contract does not define \"business day\" at all, you fall back to the ordinary meaning and to any governing-law conventions — a far less certain position, and one worth flagging to the other side rather than guessing."}</p>

      <GuideHeading id="counting">The counting method</GuideHeading>
      <GuideSubheading>Does the first day count?</GuideSubheading>
      <p>{"The usual convention is that the day of the triggering event does not count. \"Within 10 business days of receipt\" starts counting on the next business day after receipt, and the tenth such day is the deadline. This is sometimes described as counting \"clear\" days. Some statutory and court timetables count differently, and a contract is free to say \"including the day of receipt\" — so again, read the clause. Where the wording is genuinely ambiguous, the safer course is to treat the earlier date as the deadline."}</p>
      <GuideSubheading>Counting forward and backward</GuideSubheading>
      <p>{"To find a deadline, count forward from the trigger date by the stated number of business days, skipping weekends and the relevant region's bank holidays. To find the latest date you can start something and still hit a fixed deadline, count backward. The "}
        <Link href="/business-days-calculator" className={ext}>business days calculator</Link>
        {" does both — enter a negative number to count back from a deadline."}
      </p>
      <GuideSubheading>Calendar days, clear days, and business days</GuideSubheading>
      <p>{"It helps to keep three phrases distinct. \"Calendar days\" count every day including weekends and holidays. \"Clear days\" usually mean whole days that exclude both the first and the last day of a period — common in court rules. \"Business days\" exclude weekends and bank holidays but may or may not exclude the first day, depending on the wording. A period expressed in one of these can be materially longer or shorter than the same number expressed in another, so when you summarise a deadline to a client or a colleague, state which basis you used as well as the date. A date with no stated basis is an invitation to a later argument."}</p>
      <p>{"As a discipline, record your working: the trigger date, the basis, the calendar you counted on, and the resulting deadline. If the count is ever challenged, a short note made at the time is far more persuasive than reconstructing it months later."}</p>

      <GuideHeading id="examples">Worked examples</GuideHeading>
      <GuideSubheading>A 10-business-day cure period</GuideSubheading>
      <p>{"A supplier is served a notice of breach on Wednesday 18 November 2026, giving 10 business days to remedy. Counting starts on Thursday 19 November. There are no bank holidays in late November, so the clock runs over two weekends and the cure period expires on Wednesday 2 December 2026. Miss that and the right to terminate may crystallise — which is exactly why the count has to be exact."}</p>
      <GuideSubheading>Net 30 business days on an invoice</GuideSubheading>
      <p>{"An invoice dated Friday 1 May 2026 carries 30-business-day payment terms. Because the Early May bank holiday (4 May) and the Spring bank holiday (25 May) both fall inside the window in England & Wales, 30 business days runs to mid-June — later than a naive \"about six weeks\" estimate. Projecting the real date stops you chasing an invoice that is not yet overdue, and stops you paying late by assuming it is sooner than it is."}</p>
      <GuideSubheading>A deadline that runs into Christmas</GuideSubheading>
      <p>{"A 5-business-day obligation triggered on Monday 21 December 2026 has to thread through Christmas Day, the Boxing Day substitute (28 December), and two weekends. The result lands well into January. The festive fortnight is the single most common place for a \"short\" deadline to quietly become a long one, so it pays to map cure periods and payment runs against it in advance."}</p>

      <GuideHeading id="rollover">When a deadline lands on a non-business day</GuideHeading>
      <p>{"If you count purely in business days, the deadline can only ever be a business day. But contracts sometimes set a fixed calendar date (\"by 31 December\") or count in calendar days, and that date can fall on a weekend or bank holiday. For those, look for a rollover clause. Most say the deadline moves to the next business day; a minority push it to the preceding business day. The difference between \"next\" and \"preceding\" can be several days around a holiday cluster, so the exact word matters."}</p>
      <p>{"Where there is no rollover clause and the obligation falls due on a non-business day, the position is less certain and depends on the type of obligation and the governing law. This is a point to resolve in drafting, not in dispute."}</p>

      <GuideHeading id="region">Governing law and the right calendar</GuideHeading>
      <p>{"The bank holidays you exclude should match the place named in the business-day definition, which usually tracks the governing law. A contract under the law of Scotland should be counted on the Scottish calendar; one under Northern Ireland law on the Northern Irish calendar. For a cross-border deal, the parties sometimes agree that a day must be a business day in two places at once — in which case you exclude any day that is a holiday in either. Pick the matching region on the "}
        <Link href="/business-days-calculator" className={ext}>calculator</Link>
        {" before you rely on a date, and see the "}
        <Link href="/guides/uk-bank-holidays-explained" className={ext}>bank holidays guide</Link>
        {" for the full regional differences."}
      </p>

      <GuideHeading id="service">Service and deemed receipt</GuideHeading>
      <p>{"Notice clauses often combine a business-day count with a deemed-receipt rule: a notice sent by a given method is treated as received at a set time, and if that time falls outside business hours or on a non-business day, receipt is deemed to occur on the next business day. The deadline for any response then runs from that deemed receipt, not from the moment of sending. When you are checking whether a response was in time, work out deemed receipt first, then count the response window from there."}</p>
      <p>{"Email, post, and personal delivery frequently have different deemed-receipt times in the same clause, so identify the method actually used before counting."}</p>

      <GuideHeading id="traps">Common traps</GuideHeading>
      <ul className="list-disc space-y-1 pl-5">
        <li>{"Assuming \"business day\" means a plain weekday and forgetting bank holidays entirely."}</li>
        <li>{"Counting the trigger day as day one when the clause counts clear days."}</li>
        <li>{"Using the England & Wales calendar for a Scottish- or Northern Ireland-governed contract."}</li>
        <li>{"Measuring against the original date of a holiday that fell at a weekend, rather than its substitute day."}</li>
        <li>{"Confusing \"next business day\" with \"preceding business day\" in a rollover clause."}</li>
        <li>{"Running a response window from the date of sending rather than from deemed receipt."}</li>
      </ul>

      <GuideHeading id="checklist">A practical checklist</GuideHeading>
      <ul className="list-disc space-y-1 pl-5">
        <li>{"Find and read the \"business day\" definition — note the named region."}</li>
        <li>{"Identify the triggering event and whether the clause counts the first day."}</li>
        <li>{"Work out deemed receipt if a notice clause applies."}</li>
        <li>{"Count forward (or backward) in business days on the correct regional calendar."}</li>
        <li>{"Check whether any rollover clause applies and which way it pushes."}</li>
        <li>{"Where anything is ambiguous, build in a margin and take advice — the calculators here give the arithmetic, not legal advice on the meaning of a clause."}</li>
      </ul>
      <p>{"Counting business days is mechanical once the rules are clear. The risk is almost never the arithmetic — it is reading the contract correctly before you start counting."}</p>
    </GuideLayout>
  );
}
