import { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Database,
  Scale,
  UserCheck,
} from 'lucide-react';

const LAYERS = [
  {
    number: 'Layer 1',
    title: 'Capable Language Models',
    shortDesc: 'Medical-domain language comprehension and structured synthesis.',
    detail:
      'Provides foundational reasoning and structured drafting while remaining replaceable as stronger, safer foundation models emerge.',
    icon: Cpu,
  },
  {
    number: 'Layer 2',
    title: 'Medical Evidence Retrieval',
    shortDesc: 'Literature, guideline, and permitted database grounding.',
    detail:
      'Retrieves identifiable publications and practice guidelines relevant to the question before generating structured clinical output.',
    icon: Database,
  },
  {
    number: 'Layer 3',
    title: 'Evidence Assessment & Guideline Intelligence',
    shortDesc: 'Source reliability, agreement, freshness, and caveats.',
    detail:
      'Evaluates consistency, source quality, and applicability—making conflicting or insufficient evidence visible to the clinician.',
    icon: Scale,
  },
  {
    number: 'Layer 4',
    title: 'Clinician-in-the-Loop Clinical Copilot',
    shortDesc: 'Transparent doctor-facing workflow and final oversight.',
    detail:
      'Presents traceable references, safety considerations, and structured clinical summaries so the doctor remains firmly in control.',
    icon: UserCheck,
  },
];

export function ArchitectureSection() {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const selectedLayer = LAYERS[selectedIndex];

  return (
    <section
      id="architecture"
      className="border-y border-brand-border/80 bg-brand-pale py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-brand-teal-dark">
            Medical-Grade AI Vision
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.85rem)] font-bold leading-[1.14] tracking-[-0.025em] text-brand-navy">
            Not Just a Bigger Model. A Smarter Clinical Intelligence Layer.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-brand-slate sm:text-[17px]">
            General-purpose AI models are powerful. But clinical applications
            demand more than language generation. They require evidence
            retrieval, source verification, patient-context awareness,
            transparency and safety-oriented workflows.
          </p>
        </div>

        {/* 4-Layer Connected Architecture */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {LAYERS.map((layer, index) => {
            const Icon = layer.icon;
            const isSelected = selectedIndex === index;

            return (
              <div
                key={layer.number}
                className="relative flex items-stretch lg:pr-7 last:lg:pr-0"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-pressed={isSelected}
                  className={`flex w-full flex-col rounded-2xl border p-6 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-brand-teal bg-white shadow-[0_14px_32px_-16px_rgba(13,148,136,0.28)]'
                      : 'border-brand-border bg-white/80 hover:border-brand-teal/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-brand-teal text-white'
                          : 'bg-brand-pale text-brand-teal-dark'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-brand-slate">
                      {layer.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[16px] font-bold leading-snug text-brand-navy">
                    {layer.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-brand-slate">
                    {layer.shortDesc}
                  </p>
                </button>

                {index < LAYERS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute right-1.5 top-1/2 -translate-y-1/2 items-center justify-center text-brand-teal/65"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Layer Context Bar */}
        <div className="mt-6 rounded-2xl border border-brand-border bg-white px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-brand-teal-dark">
                {selectedLayer.number} &middot; {selectedLayer.title}
              </p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-brand-navy">
                {selectedLayer.detail}
              </p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-[15px] font-medium leading-relaxed text-brand-navy/90">
          Model-agnostic by design: the intelligence layer can evolve as better
          language models and evidence sources become available. Medical-grade
          reliability and clinical validation remain ongoing engineering
          objectives, not established certifications.
        </p>
      </div>
    </section>
  );
}
