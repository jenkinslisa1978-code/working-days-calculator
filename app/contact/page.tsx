import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

const CONTACT_EMAIL = "hello@workingdayscalculator.co.uk";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_NAME} — report a bug, request a feature, or ask a question.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Contact
      </h1>

      <div className="mt-6 space-y-4 text-slate-700">
        <p>
          The fastest way to reach us is by email at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            {CONTACT_EMAIL}
          </a>
          . We try to reply within two working days (using, naturally, the
          calendar these calculators run on).
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          What to include
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Bug reports:</strong> what you did, what you expected, what
            actually happened. Screenshots help. Browser and device matter for
            display issues.
          </li>
          <li>
            <strong>Feature requests:</strong> what calculation you&rsquo;re
            trying to do and why the current tools don&rsquo;t cover it.
          </li>
          <li>
            <strong>Data corrections:</strong> we source bank holiday dates
            from gov.uk so any correction needs to be visible there first —
            but if you spot a discrepancy with what gov.uk publishes, please
            do tell us.
          </li>
        </ul>

        <p className="mt-6 text-sm text-slate-500">
          We are not able to give legal, financial, or tax advice. For binding
          guidance on specific deadlines, please consult a qualified
          professional.
        </p>
      </div>
    </section>
  );
}
