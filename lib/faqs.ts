import type { FaqItem } from "@/components/FAQ";

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    q: "What is a working day in the UK?",
    a: "A working day in the UK is normally a weekday (Monday to Friday) that is not also a public bank holiday. Saturdays and Sundays do not count as working days for most legal, payroll, and contractual purposes.",
  },
  {
    q: "Do bank holidays count as working days?",
    a: "No. Bank holidays are non-working days for most employers, courts, and contracts. This calculator excludes them by default. You can change the region (England & Wales, Scotland, Northern Ireland) because the dates and the set of holidays differ.",
  },
  {
    q: "Is Saturday a working day in the UK?",
    a: "Not in the standard definition used for things like SLAs, payment terms, contract deadlines, and employment notice periods. Some industries (retail, hospitality) operate on Saturdays, but the legal and commercial default treats Saturday and Sunday as non-working days.",
  },
  {
    q: "How many working days are in a year?",
    a: "It depends on the year and the region. England & Wales typically has 252–254 working days, Scotland slightly fewer due to extra holidays (St Andrew's Day, 2nd January), and Northern Ireland fewer still (St Patrick's Day, Battle of the Boyne). See our year-by-year breakdowns for exact counts.",
  },
  {
    q: "When are UK bank holidays in 2026?",
    a: "England & Wales has eight: New Year's Day, Good Friday, Easter Monday, Early May (4 May), Spring (25 May), Summer (31 Aug), Christmas Day, and the Boxing Day substitute (28 Dec). Scotland and Northern Ireland have additional dates. See the bank holiday pages for the full list per region.",
  },
  {
    q: "Are bank holidays different in Scotland?",
    a: "Yes. Scotland does not observe Easter Monday but adds 2nd January and St Andrew's Day. The Summer bank holiday is the first Monday in August in Scotland (rather than the last Monday in England & Wales). Pick \"Scotland\" in the region selector to use the correct dates.",
  },
  {
    q: "How do I calculate Net 30 working days?",
    a: "Use the calculator above. Enter the invoice or trigger date as the start date, enter 30 in the working days field, and pick the region whose calendar applies to the obligation. The result is the date by which payment or action is due.",
  },
  {
    q: "Does this calculator include public holidays for Northern Ireland?",
    a: "Yes. Selecting Northern Ireland adds St Patrick's Day (17 March) and Battle of the Boyne (12 July) on top of the standard UK bank holidays, with substitute days applied automatically when these fall at a weekend.",
  },
  {
    q: "Is there a legal right to take bank holidays off?",
    a: "No. There is no automatic statutory right to bank holidays off work, and no automatic right to extra pay for working them. Whether you get them off, and whether they count towards your 5.6 weeks of statutory annual leave, depends on your contract. ACAS has detailed guidance on how bank holidays interact with holiday entitlement.",
  },
  {
    q: "Why do calculations run in UTC?",
    a: "Working with UTC dates avoids a class of off-by-one bugs that appear around the spring and autumn clock changes, when a naive local-time calculation can shift a result by a day. Bank holidays are whole calendar days, so the time zone never changes which day a deadline lands on here.",
  },
];

export const BUSINESS_DAYS_FAQS: FaqItem[] = [
  {
    q: "What's the difference between a business day and a working day?",
    a: "In the UK they mean the same thing in everyday and most legal use: Monday to Friday, excluding bank holidays. \"Business day\" tends to appear in commercial contracts and finance contexts; \"working day\" is more common in HR and employment.",
  },
  {
    q: "What does Net 30 mean for business days?",
    a: "Net 30 typically means payment is due 30 days after the invoice date. If the contract says \"30 business days\" it excludes weekends and bank holidays. A 30-business-day window is usually six calendar weeks or slightly more, depending on where bank holidays fall.",
  },
  {
    q: "Are business days the same in every UK region?",
    a: "No. Bank holidays differ between England & Wales, Scotland, and Northern Ireland. A contract governed by Scottish law uses the Scottish bank holiday calendar. Pick the matching region above.",
  },
  {
    q: "Do banks operate on bank holidays?",
    a: "Most retail banking services are closed on UK bank holidays. Payment processing through Bacs and CHAPS pauses on bank holidays in the relevant region. Faster Payments runs every day, so retail-level transfers between consumer accounts often still arrive.",
  },
  {
    q: "How are contract deadlines that fall on a non-business day handled?",
    a: "Most UK contracts include a clause that pushes a deadline falling on a non-business day to the next business day. Check the specific contract — the rule can also push backwards, or the parties may have agreed a different calendar entirely.",
  },
  {
    q: "Can I use this for international business days?",
    a: "This calculator uses UK bank holiday data only. For cross-border contracts you should agree which jurisdiction's calendar applies and, if it's not the UK, use a calculator that supports that country.",
  },
  {
    q: "How is a \"business day\" usually defined in a contract?",
    a: "A typical definition reads something like \"a day other than a Saturday, Sunday or public holiday in England on which banks are open for general business in London\". The exact wording matters: a London-banks test, a named-region test, and a simple \"weekday\" test can produce different deadlines in a year with awkwardly placed holidays.",
  },
  {
    q: "Does the day of the triggering event count as the first business day?",
    a: "Usually not. Most clauses count from the day after the event — so \"within 10 business days of receipt\" starts counting on the next business day after receipt. Some statutory and court timetables count differently, so always read the clause or rule that applies.",
  },
  {
    q: "How many business days are in a typical month?",
    a: "Between about 19 and 23, depending on the month's length, where the weekends fall, and how many bank holidays land in it. April and May in England & Wales are often lighter because of Easter and the two May bank holidays; see the month-by-month pages for exact figures.",
  },
  {
    q: "What happens to deadlines over Christmas?",
    a: "The week between Christmas and New Year contains Christmas Day, Boxing Day, and often substitute days, so very few business days fall in it. A \"5 business day\" task started in mid-December can easily run into January. Plan cure periods, payment runs, and notice periods around this gap.",
  },
];

export const BETWEEN_DATES_FAQS: FaqItem[] = [
  {
    q: "Does the result include the start and end dates?",
    a: "Yes by default. Toggle the \"include both start and end dates\" checkbox if you need to count the gap between them rather than the span containing them.",
  },
  {
    q: "What if the end date is before the start date?",
    a: "The calculator counts the absolute number of working days between the two — the order you enter them in does not change the count.",
  },
  {
    q: "How accurate are the bank holiday dates?",
    a: "Bank holiday data comes from the official gov.uk feed and includes substitute days (when a holiday falls at a weekend). It currently covers 2019 to 2028.",
  },
  {
    q: "Why isn't the working-day count just calendar days divided by seven times five?",
    a: "That shortcut ignores bank holidays and breaks down whenever the range starts or ends mid-week. Counting day by day, as this tool does, is the only reliable way to get the exact figure for a specific span.",
  },
  {
    q: "How do I count the working days left until a deadline?",
    a: "Enter today as the start date and the deadline as the end date. Switching off the inclusive toggle gives you the clear working days between now and then; leaving it on counts both ends.",
  },
  {
    q: "Can I use this to check annual leave taken?",
    a: "Yes, for a continuous block of leave. Enter the first and last day off and the tool returns the working days in that span, which is usually how leave is deducted. If your working pattern is not Monday to Friday, treat the result as a starting point and adjust for your own days.",
  },
  {
    q: "Does it handle a range that crosses into another year?",
    a: "Yes. The count walks every day in the range regardless of how many year boundaries it crosses, applying the correct bank holidays for each year within the supported 2019–2028 window.",
  },
  {
    q: "What counts as a weekend day in the breakdown?",
    a: "Every Saturday and Sunday in the range, whether or not a bank holiday substitute later falls on the following Monday. Bank holidays are reported separately so you can see exactly why the working-day total is lower than the weekday total.",
  },
  {
    q: "Is the count affected by which region I choose?",
    a: "It can be. The calendar days, weekend days, and total days stay the same, but the working-day figure drops for any region with extra holidays in the range — for example a span across early August will differ between Scotland and England & Wales because the Summer bank holiday falls on a different Monday.",
  },
];

export const ADD_WORKING_DAYS_FAQS: FaqItem[] = [
  {
    q: "How is \"add 5 working days\" interpreted?",
    a: "The result is the date that is 5 working days after the start date, skipping weekends and bank holidays. The start date itself is not counted — so adding 5 to a Monday lands on the following Monday (assuming no bank holidays in between).",
  },
  {
    q: "Can I subtract working days?",
    a: "Yes. Enter a negative number in the working days field to count backwards from the start date. This is how you work out the latest date to start a task so it finishes by a fixed deadline.",
  },
  {
    q: "Why is my result different from another calculator?",
    a: "The two most common reasons: (1) different region — Scotland and Northern Ireland have extra bank holidays; (2) a different definition of \"working days\" — some calculators include Saturdays or count the start date as day one. Check both settings.",
  },
  {
    q: "Does the start date count as day zero or day one?",
    a: "Day zero. Counting begins on the next working day after the start date, which matches how most UK contracts and notice periods are written (\"within X working days of\" an event). If your rule counts the start date itself, add one fewer day.",
  },
  {
    q: "What if the start date is a weekend or bank holiday?",
    a: "It still works. The start date is only a reference point; counting begins from the next working day either way. If you need the result to begin from the next working day on or after a weekend start, add the days as normal — the skipped weekend is already accounted for.",
  },
  {
    q: "How do I add working days for a Scottish or Northern Irish deadline?",
    a: "Select the matching region before you calculate. A deadline under Scottish law should use the Scottish calendar (2nd January, St Andrew's Day, the early-August Summer holiday), and a Northern Ireland deadline should include St Patrick's Day and the Battle of the Boyne.",
  },
  {
    q: "Can I add a large number of working days, like 90?",
    a: "Yes, there's no practical limit within the supported date range. Ninety working days is roughly eighteen calendar weeks once weekends and any bank holidays in the span are stripped out — useful for long-stop dates and probation periods quoted in working days.",
  },
  {
    q: "Does \"within 10 working days\" include today?",
    a: "By the usual reading, no. The clock starts on the next working day, so a task notified on a Monday with a 10-working-day window is due two weeks on the Friday, assuming no bank holidays. If the wording is ambiguous, the safer course is to treat the earlier date as the deadline.",
  },
  {
    q: "How do I find the latest start date to hit a fixed deadline?",
    a: "Enter the deadline as the start date and subtract the number of working days the task needs. The result is the last working day you can begin and still finish on time.",
  },
];
