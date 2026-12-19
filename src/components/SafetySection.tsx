import { AlertCircle, Link2, ShieldCheck, UserCheck } from 'lucide-react';

const SAFETY_PRINCIPLES = [
  {
    index: '01',
    title: 'Source Traceability',
    description:
      'Clinical claims should connect to identifiable research or guideline sources.',
    icon: Link2,
    surface: 'bg-brand-pale/65',
  },
  {
    index: '02',
    title: 'Uncertainty Disclosure',
    description:
      'Communicate insufficient, conflicting or low-quality evidence.',
    icon: AlertCircle,
    surface: 'bg-brand-blue/55',
  },
  {
    index: '03',
    title: 'Patient Safety Awareness',
    description:
      'Surface relevant clinical limitations and potential safety considerations.',
    icon: ShieldCheck,
    surface: 'bg-brand-blue/45',
  },
  {
    index: '04',
    title: 'Clinician Oversight',
    description:
      'AI supports doctors. The clinician retains decision-making responsibility.',
    icon: UserCheck,
    surface: 'bg-brand-pale/55',
  },
];

export function SafetySection() {
  return (
    <section
      id="safety-trust"
      className="border-b border-brand-border/70 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-brand-teal-dark">
              Clinical Safety &amp; Trust
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.025em] text-brand-navy">
              Intelligence Must Be Transparent. Clinical Decisions Must Remain
              Human.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-brand-slate">
              Every part of the Medikyne workflow is guided by restraint: make
              the underlying evidence inspectable, disclose where knowledge is
              incomplete, and keep final authority with the practicing
              clinician.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {SAFETY_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`flex flex-col rounded-2xl border border-brand-border p-6 transition-colors duration-200 hover:border-brand-teal/40 ${item.surface}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-teal-dark shadow-[0_1px_4px_rgba(23,43,58,0.05)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11.5px] tabular-nums text-brand-slate">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[15px] font-bold tracking-[0.04em] uppercase text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-brand-slate">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
