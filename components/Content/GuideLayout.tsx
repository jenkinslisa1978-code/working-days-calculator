import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export interface TocItem {
  id: string;
  label: string;
}

// Shared wrapper for the long-form /guides pages: heading, "last reviewed"
// line, on-page contents, Article structured data, and a consistent footer
// pointing back to the calculators.
export default function GuideLayout({
  title,
  description,
  path,
  reviewed,
  toc,
  children,
}: {
  title: string;
  description: string;
  path: string; // e.g. "/guides/uk-bank-holidays-explained"
  reviewed: string; // human-readable date
  toc: TocItem[];
  children: React.ReactNode;
}) {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    inLanguage: "en-GB",
    isAccessibleForFree: true,
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/guides" className="hover:text-blue-700">
          Guides
        </Link>{" "}
        / <span className="text-slate-700">{title}</span>
      </nav>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-base text-slate-600 sm:text-lg">{description}</p>
      <p className="mt-2 text-sm text-slate-500">Last reviewed: {reviewed}</p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          On this page
        </h2>
        <ul className="mt-2 space-y-1.5 text-sm">
          {toc.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className="text-blue-700 hover:underline underline-offset-2"
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="prose-guide mt-8 space-y-4 text-slate-700">{children}</div>

      <div className="mt-10 rounded-xl border border-blue-100 bg-blue-50/60 p-5 text-sm">
        <p className="font-medium text-slate-900">Put this into practice</p>
        <p className="mt-1 text-slate-700">
          Use the{" "}
          <Link href="/" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
            working days calculator
          </Link>
          , the{" "}
          <Link
            href="/business-days-calculator"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            business days calculator
          </Link>
          , or the{" "}
          <Link
            href="/days-between-dates"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            days-between-dates tool
          </Link>{" "}
          to apply any of the rules covered here to a real date.
        </p>
      </div>
    </article>
  );
}

// Reusable section heading with an anchor target, matching the site's type scale.
export function GuideHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 pt-4 text-2xl font-semibold tracking-tight text-slate-900"
    >
      {children}
    </h2>
  );
}

export function GuideSubheading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="pt-2 text-lg font-semibold tracking-tight text-slate-900">
      {children}
    </h3>
  );
}
