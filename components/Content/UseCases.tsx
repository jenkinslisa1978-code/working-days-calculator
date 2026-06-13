// A four-up "who uses this and why" grid. Each calculator page passes its own
// HR / legal / payroll / project-management copy so the sections stay distinct
// across the site rather than repeating one block of text.

export interface UseCaseItem {
  heading: string;
  body: string;
}

export default function UseCases({
  items,
  heading = "Who uses this, and how",
}: {
  items: UseCaseItem[];
  heading?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
        {heading}
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <h3 className="text-base font-semibold text-slate-900">
              {item.heading}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
