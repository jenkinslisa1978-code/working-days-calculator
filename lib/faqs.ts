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
    a: "England & Wales has eight: New Year's Day, Good Friday, Easter Monday, Early May (4 May), Spring (25 May), Summer (31 Aug), Christmas Day, and Boxing Day substitute (28 Dec). Scotland and Northern Ireland have additional dates. See the bank holiday pages for the full list per region.",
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
];

export const ADD_WORKING_DAYS_FAQS: FaqItem[] = [
  {
    q: "How is \"add 5 working days\" interpreted?",
    a: "The result is the date that is 5 working days after the start date, skipping weekends and bank holidays. The start date itself is not counted — so adding 5 to a Monday lands on the following Monday (assuming no bank holidays in between).",
  },
  {
    q: "Can I subtract working days?",
    a: "Yes. Enter a negative number in the working days field to count backwards from the start date.",
  },
  {
    q: "Why is my result different from another calculator?",
    a: "The two most common reasons: (1) different region — Scotland and Northern Ireland have extra bank holidays; (2) different definition of \"working days\" — some calculators include Saturdays. Check both settings.",
  },
];
