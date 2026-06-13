import Link from "next/link";
import { SITE_NAME, SISTER_SITE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getUTCFullYear();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10 text-sm text-slate-600 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-5">
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              Calculators
            </h2>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-blue-700">
                  Working days
                </Link>
              </li>
              <li>
                <Link href="/business-days-calculator" className="hover:text-blue-700">
                  Business days
                </Link>
              </li>
              <li>
                <Link href="/days-between-dates" className="hover:text-blue-700">
                  Days between dates
                </Link>
              </li>
              <li>
                <Link href="/add-working-days" className="hover:text-blue-700">
                  Add working days
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              By year
            </h2>
            <ul className="space-y-2">
              {[2024, 2025, 2026, 2027, 2028].map((y) => (
                <li key={y}>
                  <Link
                    href={`/working-days-in-year/${y}`}
                    className="hover:text-blue-700"
                  >
                    Working days in {y}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              Bank holidays
            </h2>
            <ul className="space-y-2">
              <li>
                <Link href="/bank-holidays/2026" className="hover:text-blue-700">
                  UK 2026
                </Link>
              </li>
              <li>
                <Link href="/bank-holidays/2027" className="hover:text-blue-700">
                  UK 2027
                </Link>
              </li>
              <li>
                <Link href="/bank-holidays/scotland" className="hover:text-blue-700">
                  Scotland
                </Link>
              </li>
              <li>
                <Link
                  href="/bank-holidays/northern-ireland"
                  className="hover:text-blue-700"
                >
                  Northern Ireland
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              Guides
            </h2>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/guides/uk-bank-holidays-explained"
                  className="hover:text-blue-700"
                >
                  Bank holidays explained
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/calculating-business-days-for-contracts"
                  className="hover:text-blue-700"
                >
                  Business days for contracts
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/how-to-handle-bank-holidays-in-payroll"
                  className="hover:text-blue-700"
                >
                  Bank holidays in payroll
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              About
            </h2>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-blue-700">
                  About
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-blue-700">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-700">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-sm">
          <p className="font-medium text-slate-900">Related tool</p>
          <p className="mt-1 text-slate-700">
            Calculating holiday entitlement or pay?{" "}
            <a
              href={SISTER_SITE.url}
              className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
              rel="external"
            >
              {SISTER_SITE.name} ↗
            </a>{" "}
            — our sister site covers the Working Time Regulations 2024, the
            12.07% accrual rule, and pay calculations for every worker type.
          </p>
        </div>
        <p className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
          © {year} {SITE_NAME}. Bank holiday data sourced from gov.uk. This site
          provides information, not legal or financial advice.
        </p>
      </div>
    </footer>
  );
}
