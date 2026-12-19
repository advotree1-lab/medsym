import { FileWarning, Layers, Library } from 'lucide-react';

const PROBLEMS = [
  {
    index: '01',
    title: 'Information Overload',
    description:
      'Medical knowledge continues to expand. Finding relevant, reliable and current evidence can be time-consuming.',
    icon: Library,
  },
  {
    index: '02',
    title: 'Unverified AI Responses',
    description:
      'Fluent AI-generated answers are not necessarily accurate, current or clinically appropriate.',
    icon: FileWarning,
  },
  {
    index: '03',
    title: 'Fragmented Clinical Evidence',
    description:
      'Research papers, clinical guidelines and patient-specific information are often distributed across different sources.',
    icon: Layers,
  },
];

export function ProblemSection() {
  return (
    <section
      id="why-medikyne"
      className="border-b border-brand-border/70 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-brand-teal-dark">
              Why Medikyne
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.1vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.025em] text-brand-navy">
              Medical AI Should Do More Than Generate Answers.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.68] text-brand-slate">
              Doctors increasingly interact with generative AI, but important
              questions remain around evidence quality, source verification,
              clinical relevance and patient safety.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROBLEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.index}
                className="flex flex-col rounded-2xl border border-brand-border bg-white p-7 transition-colors duration-200 hover:border-brand-teal/35 hover:bg-brand-pale/30"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-pale text-brand-teal-dark">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[12px] font-medium tabular-nums text-brand-slate">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[19px] font-bold tracking-[-0.015em] text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-brand-slate">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl bg-brand-pale/75 px-6 py-5 sm:px-8 sm:py-6">
          <p className="font-display text-[16px] font-semibold leading-relaxed text-brand-navy sm:text-[17px]">
            Medikyne aims to bring these elements into one evidence-oriented
            clinical intelligence workflow.
          </p>
        </div>
      </div>
    </section>
  );
}
