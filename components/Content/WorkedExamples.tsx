// Presentational worked-example blocks. The dates and results are computed by
// the page (server component) using the same engine that powers the calculator,
// so every example is provably correct rather than typed out by hand.

export interface WorkedExample {
  /** Short scenario title, e.g. "Net 30 working days on an invoice". */
  title: string;
  /** One-line setup of the scenario. */
  scenario: string;
  /** The question being answered. */
  question: string;
  /** The computed answer, already formatted (e.g. "Tuesday, 5 May 2026"). */
  answer: string;
  /** Plain-English explanation of how the result lands where it does. */
  working: string;
}

export default function WorkedExamples({
  items,
  heading = "Worked examples",
  intro,
}: {
  items: WorkedExample[];
  heading?: string;
  intro?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
        {heading}
      </h2>
      {intro ? <p className="mt-2 text-slate-600">{intro}</p> : null}
      <div className="mt-4 space-y-4">
        {items.map((ex, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-base font-semibold text-slate-900">
              {ex.title}
            </h3>
            <p className="mt-2 text-sm text-slate-700">{ex.scenario}</p>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-medium text-slate-500 sm:w-28 sm:shrink-0">
                  Question
                </dt>
                <dd className="text-slate-700">{ex.question}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-medium text-slate-500 sm:w-28 sm:shrink-0">
                  Answer
                </dt>
                <dd className="font-semibold text-blue-700">{ex.answer}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-medium text-slate-500 sm:w-28 sm:shrink-0">
                  Why
                </dt>
                <dd className="text-slate-700">{ex.working}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
