import { SITE_URL } from "@/lib/site";

export interface FaqItem {
  q: string;
  a: string;
}

interface Props {
  items: FaqItem[];
  /** Heading shown above the list */
  heading?: string;
}

export default function FAQ({ items, heading = "Frequently asked questions" }: Props) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: i.a,
      },
    })),
  };
  return (
    <section aria-labelledby="faq-heading" className="mt-10">
      <h2
        id="faq-heading"
        className="text-2xl font-semibold tracking-tight text-slate-900"
      >
        {heading}
      </h2>
      <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
        {items.map((item, idx) => (
          <details
            key={idx}
            className="group py-4 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-base font-medium text-slate-900">
              {item.q}
              <span className="rounded-full border border-slate-300 px-2 text-sm text-slate-500 transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {item.a}
            </p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        data-site-url={SITE_URL}
      />
    </section>
  );
}
