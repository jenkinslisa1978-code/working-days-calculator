import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `Privacy policy for ${SITE_NAME}. How we handle data, cookies, advertising, and your rights under UK GDPR.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Privacy policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated: 13 June 2026.
      </p>

      <div className="mt-6 space-y-5 text-slate-700">
        <p>
          This privacy policy explains what data {SITE_NAME} (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) collects about visitors to{" "}
          <a
            href={SITE_URL}
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            {SITE_URL}
          </a>
          , how that data is used, and the rights you have under the UK General
          Data Protection Regulation (UK GDPR) and the Data Protection Act
          2018.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          Who is responsible for your data
        </h2>
        <p>
          {SITE_NAME} is the data controller for the limited processing described
          here. For analytics and advertising, the third-party providers named
          below (principally Google) act as independent controllers of the data
          they collect through their own cookies and technologies, under their
          own privacy policies. If you have a question about this policy, contact
          us through the{" "}
          <a
            href="/contact"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            contact page
          </a>
          .
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          Lawful basis for processing
        </h2>
        <p>
          Where we set non-essential cookies — analytics and advertising — our
          lawful basis is your <strong>consent</strong>, given through the cookie
          prompt and capable of being withdrawn at any time. Any strictly
          necessary processing needed to serve the site securely relies on our{" "}
          <strong>legitimate interests</strong> in running and protecting it. We
          do not rely on consent for the parts of the site that work without
          cookies — the calculators themselves run entirely in your browser.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          What we collect
        </h2>
        <p>
          The calculators on this site run entirely in your browser. We do not
          ask for and do not store the dates you enter, your region selection,
          or any other input you provide to the calculators.
        </p>
        <p>
          We use{" "}
          <strong>localStorage</strong> to remember your last-used region
          selection (England &amp; Wales, Scotland, or Northern Ireland) so the
          calculator opens with the right calendar next time. This is stored on
          your own device and is not sent to us or anyone else.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          Analytics
        </h2>
        <p>
          We use <strong>Google Analytics 4</strong> to count visitor totals
          and see which pages are most useful. Google Analytics sets cookies
          that allow it to recognise return visits to the site, with IP
          addresses anonymised before they reach Google.
        </p>
        <p>
          We only enable Google Analytics cookies if you accept them via the
          consent prompt shown the first time you visit the site. If you
          decline, no analytics cookies are set on your device. You can change
          your decision at any time by clearing your browser&rsquo;s storage
          for this site (the prompt will reappear on your next visit).
        </p>
        <p>
          Google&rsquo;s use of data is described in its{" "}
          <a
            href="https://policies.google.com/privacy"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            privacy policy
          </a>
          .
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          Advertising — Google AdSense
        </h2>
        <p>
          We display advertisements served by{" "}
          <strong>Google AdSense</strong>. Google, as a third-party vendor, uses
          cookies and similar technologies to:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Show ads relevant to your interests where you consent.</li>
          <li>Measure ad impressions and clicks.</li>
          <li>Prevent fraudulent or abusive behaviour with their service.</li>
        </ul>
        <p>
          Google and its partners use the <strong>DoubleClick</strong> family of
          cookies — including the <strong>DoubleClick DART cookie</strong> — and
          similar identifiers to serve and measure ads. The DART cookie enables
          Google and its partners to serve ads to visitors based on their visit
          to this site and other sites on the internet. These DoubleClick
          cookies are set on the <code>doubleclick.net</code> and{" "}
          <code>google.com</code> domains by Google, not by us, and only after
          you give consent through the cookie prompt where consent is required.
        </p>
        <p>
          Google&rsquo;s use of advertising cookies is governed by its{" "}
          <a
            href="https://policies.google.com/privacy"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            privacy policy
          </a>{" "}
          and its{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            advertising and DoubleClick technologies notice
          </a>
          . You can manage or opt out of personalised advertising via{" "}
          <a
            href="https://www.google.com/settings/ads"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            Google Ads Settings
          </a>
          , review the vendors at{" "}
          <a
            href="https://www.google.com/settings/ads/preferences"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            Google&rsquo;s ad preferences
          </a>
          , or use the industry opt-out at{" "}
          <a
            href="https://www.youronlinechoices.eu/"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
            rel="external noopener"
          >
            youronlinechoices.eu
          </a>
          . For EU and UK visitors, Google asks for consent to use advertising
          cookies where required, through its consent management framework.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          Data retention
        </h2>
        <p>
          We do not store any personal data on our own servers — the
          calculators keep nothing, and the only on-device storage is the region
          preference described above, which stays on your device until you clear
          it. Data collected by Google Analytics and Google AdSense is retained
          according to Google&rsquo;s own retention schedules, which you can
          review and, in some cases, adjust in your Google account.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          International transfers
        </h2>
        <p>
          Google is a global provider and may process data outside the UK and
          European Economic Area. Where it does, it relies on safeguards such as
          the UK Addendum to the EU Standard Contractual Clauses. Details are set
          out in Google&rsquo;s privacy policy linked above.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          Your rights
        </h2>
        <p>
          Under UK GDPR you have the right to access, correct, or delete any
          personal data we hold about you, the right to object to processing,
          and the right to lodge a complaint with the Information
          Commissioner&rsquo;s Office (ICO). Because we don&rsquo;t collect
          personal data directly, requests of this kind typically need to be
          made to the third-party services described above (Google) rather
          than to us.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          Changes to this policy
        </h2>
        <p>
          We may update this policy from time to time to reflect changes in
          our practices or in applicable law. The &ldquo;last updated&rdquo;
          date at the top will always reflect the current version.
        </p>
      </div>
    </section>
  );
}
