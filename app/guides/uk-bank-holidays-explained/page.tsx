import type { Metadata } from "next";
import Link from "next/link";
import GuideLayout, {
  GuideHeading,
  GuideSubheading,
  type TocItem,
} from "@/components/Content/GuideLayout";

const PATH = "/guides/uk-bank-holidays-explained";

export const metadata: Metadata = {
  title: "UK Bank Holidays Explained",
  description:
    "What a UK bank holiday is in law, why England & Wales, Scotland, and Northern Ireland differ, how substitute days work, and whether staff get the day off or extra pay.",
  alternates: { canonical: PATH },
};

const TOC: TocItem[] = [
  { id: "what", label: "What a bank holiday actually is" },
  { id: "england-wales", label: "Bank holidays in England & Wales" },
  { id: "scotland", label: "Bank holidays in Scotland" },
  { id: "northern-ireland", label: "Bank holidays in Northern Ireland" },
  { id: "substitute", label: "Substitute days, and why they matter" },
  { id: "one-off", label: "One-off and royal bank holidays" },
  { id: "time-off", label: "Do staff have a right to the day off?" },
  { id: "annual-leave", label: "Bank holidays and annual leave" },
  { id: "impact", label: "How banks, courts, and contracts treat them" },
  { id: "takeaways", label: "Key takeaways" },
];

const ext =
  "text-blue-700 underline underline-offset-2 hover:text-blue-800";

export default function Guide() {
  return (
    <GuideLayout
      title="UK bank holidays explained"
      description="A plain-English guide to what a bank holiday is, why the three UK regions differ, and what it means for time off, pay, and deadlines."
      path={PATH}
      reviewed="13 June 2026"
      toc={TOC}
    >
      <p>{"\"Bank holiday\" is one of those terms almost everyone uses and very few people can define. It is not a synonym for \"public holiday\", it is not a guaranteed day off, and it does not mean the same thing in Edinburgh, Belfast, and Birmingham. If you run payroll, manage staff, draft contracts, or plan projects, the detail matters — a single misplaced assumption can move a deadline or a pay date by a day or more."}</p>
      <p>{"This guide sets out what a bank holiday is, lists the holidays for each of the three UK regions, explains the substitute-day rule that trips so many people up, and covers the practical questions about time off and pay that come up every year."}</p>

      <GuideHeading id="what">What a bank holiday actually is</GuideHeading>
      <p>
        {"The modern framework comes from the "}
        <a
          href="https://www.legislation.gov.uk/ukpga/1971/80"
          className={ext}
          rel="external noopener"
        >
          Banking and Financial Dealings Act 1971
        </a>
        {". The Act names certain days as bank holidays and, crucially, gives the government the power to appoint additional ones by royal proclamation. That is the legal hook used to create one-off holidays such as the 2022 Platinum Jubilee day and the 2023 Coronation day."}
      </p>
      <p>{"Historically a bank holiday was exactly that — a day on which banks were shut and no payments cleared, so commercial obligations falling due that day rolled over. That banking origin still shapes how the day works today: it is fundamentally about which days the financial and commercial system treats as closed, not about a universal entitlement to stay at home. Some holidays, such as Christmas Day and Good Friday, are common-law or customary holidays rather than formal bank holidays, but in everyday use they are all lumped together as \"bank holidays\" and the practical effect is the same."}</p>
      <p>{"The single most important point is this: there is no general statutory right to take a bank holiday off work, and no automatic right to be paid more for working one. Whether you get the day off, and on what terms, depends on your employment contract. We come back to that below."}</p>
      <p>
        {"The authoritative list of dates, including future years, is published and maintained by the government at "}
        <a href="https://www.gov.uk/bank-holidays" className={ext} rel="external noopener">
          gov.uk/bank-holidays
        </a>
        {". Every date used across this site comes from that feed."}
      </p>

      <GuideHeading id="england-wales">Bank holidays in England &amp; Wales</GuideHeading>
      <p>{"England and Wales share the same set of eight bank holidays in a normal year:"}</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>{"New Year's Day (1 January)"}</li>
        <li>{"Good Friday (the Friday before Easter Sunday)"}</li>
        <li>{"Easter Monday (the Monday after Easter Sunday)"}</li>
        <li>{"Early May bank holiday (the first Monday in May)"}</li>
        <li>{"Spring bank holiday (the last Monday in May)"}</li>
        <li>{"Summer bank holiday (the last Monday in August)"}</li>
        <li>{"Christmas Day (25 December)"}</li>
        <li>{"Boxing Day (26 December)"}</li>
      </ul>
      <p>{"Three of those — Early May, Spring, and Summer — are fixed to a Monday, so they always produce a three-day weekend. Good Friday and Easter Monday move with the date of Easter, which can fall anywhere from late March to late April, and that movement is the main reason the number of working days in spring varies noticeably from one year to the next."}</p>

      <GuideHeading id="scotland">Bank holidays in Scotland</GuideHeading>
      <p>{"Scotland keeps the same broad shape but with important differences. It adds 2nd January — a second new-year holiday with deep roots in Scottish custom — and St Andrew's Day on 30 November, Scotland's national day, which became a formal bank holiday in 2007. It does not observe Easter Monday."}</p>
      <p>{"The Summer bank holiday also moves: in Scotland it is the first Monday in August, not the last. That single difference means a deadline counted in working days across early August can land on a different date in Glasgow than in London. In practice, many Scottish towns and cities also observe local trades or spring holidays that are not UK-wide bank holidays at all, which is why local knowledge still matters north of the border."}</p>

      <GuideHeading id="northern-ireland">Bank holidays in Northern Ireland</GuideHeading>
      <p>{"Northern Ireland observes all of the England & Wales holidays, including Easter Monday, and adds two of its own: St Patrick's Day on 17 March, and the Battle of the Boyne, also called Orangemen's Day, on 12 July. That gives Northern Ireland the longest list of the three regions in a typical year."}</p>
      <p>{"For an employer with staff across the UK, this is the practical headache: the same calendar year can produce three different working-day totals depending on region, and a notice period or service deadline that is correct in one region can be a day out in another. Always count against the region whose calendar actually governs the obligation."}</p>

      <GuideHeading id="substitute">Substitute days, and why they matter</GuideHeading>
      <p>{"When a fixed-date bank holiday — New Year's Day, Christmas Day, or Boxing Day — falls on a Saturday or Sunday, the holiday is not simply lost. A \"substitute day\" (sometimes called a day in lieu) is created on the next available weekday, usually the following Monday, or the Tuesday if the Monday is itself already a holiday."}</p>
      <p>{"The detail that catches people out is that the substitute day, not the original calendar date, is the bank holiday for legal, payroll, and contractual purposes. If Christmas Day falls on a Saturday, the bank holiday is the following Monday. A payment or notice deadline is measured against that Monday. Counting against 25 December in that scenario would give the wrong answer."}</p>
      <p>{"The festive period is where substitutes pile up. When Christmas and Boxing Day both fall at a weekend, two substitute days appear in the following week, and if New Year's Day is also affected, the first working days of January can be very thin on the ground. Our "}
        <Link href="/bank-holidays" className={ext}>bank holiday pages</Link>
        {" flag every substitute day so you can see at a glance which date actually counts."}
      </p>

      <GuideHeading id="one-off">One-off and royal bank holidays</GuideHeading>
      <p>{"On top of the regular calendar, the government can proclaim one-off bank holidays for national occasions. Recent examples include the extra Spring holiday and Platinum Jubilee day in June 2022, the bank holiday for the State Funeral of Queen Elizabeth II in September 2022, and the Coronation of King Charles III in May 2023. Scotland also has a one-off holiday tied to a major sporting event in the data for 2026."}</p>
      <p>{"These are easy to miss because they break the usual pattern, and they do not always apply uniformly across employers — a proclaimed holiday is still subject to the same \"depends on your contract\" rule as any other. When one is announced, check whether your contracts treat \"bank holidays\" as a moving list (which automatically picks up new ones) or a fixed list set when the contract was signed."}</p>

      <GuideHeading id="time-off">Do staff have a right to the day off?</GuideHeading>
      <p>{"No — and this surprises people every year. There is no statutory right to take bank holidays off, and no statutory right to extra pay (such as time-and-a-half or double time) for working them. Everything turns on the wording of the contract and any custom and practice that has built up."}</p>
      <p>
        {"The guidance from "}
        <a href="https://www.acas.org.uk/" className={ext} rel="external noopener">
          ACAS
        </a>
        {" is the practical reference point most HR teams use. A contract might give bank holidays off in addition to annual leave, include them within the annual leave allowance, or say nothing — in which case what has actually happened in practice over time becomes relevant. The cleanest approach, and the one ACAS encourages, is to spell it out in writing so there is no ambiguity about entitlement, pay, or what happens when someone works the day."}
      </p>
      <GuideSubheading>Part-time workers</GuideSubheading>
      <p>{"Part-time staff must not be treated less favourably than full-timers. Because most bank holidays fall on a Monday, a part-timer who never works Mondays could otherwise lose out, or gain, depending on their pattern. The usual fix is to give part-time workers a pro-rata bank holiday entitlement calculated on their contracted hours, so everyone gets a fair share regardless of which days they work."}</p>

      <GuideHeading id="annual-leave">Bank holidays and annual leave</GuideHeading>
      <p>
        {"Almost all workers are entitled to a statutory minimum of 5.6 weeks' paid holiday a year — 28 days for someone working five days a week. The "}
        <a href="https://www.gov.uk/holiday-entitlement-rights" className={ext} rel="external noopener">
          gov.uk holiday entitlement guidance
        </a>
        {" is clear that an employer can choose to include bank holidays within that 5.6 weeks. So eight bank holidays plus 20 days of \"annual leave\" can lawfully make up the full 28-day entitlement; they do not have to be on top of it."}
      </p>
      <p>
        {"This is exactly where confusion and underpayment creep in, especially for part-year and irregular-hours workers. The mechanics of entitlement and holiday pay — the 5.6-week rule, the 12.07% accrual method, and the rules that changed for part-year workers — are involved enough that we cover them on a dedicated sister site, the "}
        <a href="https://holidaypaycalculator.co.uk" className={ext} rel="external noopener">
          UK Holiday Pay Calculator
        </a>
        {". If your question is really about entitlement or pay rather than dates, start there."}
      </p>

      <GuideHeading id="impact">How banks, courts, and contracts treat them</GuideHeading>
      <p>{"The banking origin of the holiday still shows in how money moves. BACS payments — the backbone of salary and supplier runs — do not process on bank holidays, so a three-working-day BACS cycle that straddles a holiday takes an extra calendar day to land. CHAPS, used for high-value same-day transfers, also pauses. Faster Payments, by contrast, runs every day, which is why a personal transfer can still arrive on a bank holiday even though a salary run will not."}</p>
      <p>{"Courts and many statutory timetables exclude bank holidays from short deadlines, and commercial contracts almost always define obligations in \"business days\" precisely so that nothing falls due on a day the system is closed. We cover the contract side in detail in "}
        <Link href="/guides/calculating-business-days-for-contracts" className={ext}>
          calculating business days for contracts
        </Link>
        {", and the payroll side in "}
        <Link href="/guides/how-to-handle-bank-holidays-in-payroll" className={ext}>
          how to handle bank holidays in payroll
        </Link>
        {"."}
      </p>

      <GuideHeading id="takeaways">Key takeaways</GuideHeading>
      <ul className="list-disc space-y-1 pl-5">
        <li>{"A bank holiday is a day the financial and commercial system treats as closed — not an automatic right to time off or extra pay."}</li>
        <li>{"England & Wales has eight in a normal year; Scotland swaps Easter Monday for 2nd January and St Andrew's Day and moves the Summer holiday to early August; Northern Ireland adds St Patrick's Day and the Battle of the Boyne."}</li>
        <li>{"When a fixed holiday falls at a weekend, the substitute weekday is the one that counts — measure deadlines against it."}</li>
        <li>{"Entitlement and pay depend on the contract; ACAS recommends writing the position down clearly."}</li>
        <li>{"Bank holidays can be included within the 5.6-week statutory leave entitlement, and part-timers should get a pro-rata share."}</li>
      </ul>
      <p>{"Once you know which days count for your region, the arithmetic is straightforward — and that is what the calculators on this site are for."}</p>
    </GuideLayout>
  );
}
