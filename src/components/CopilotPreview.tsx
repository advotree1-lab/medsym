import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ClipboardList,
  FileText,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import logoImg from '../assets/medikyne-logo.png';

type PreviewTab = 'overview' | 'evidence' | 'assessment' | 'summary';

const TABS: { id: PreviewTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'evidence', label: 'Retrieved' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'summary', label: 'Summary' },
];

const RETRIEVED_SOURCES = [
  {
    category: 'PubMed Literature',
    detail: 'Indexed peer-reviewed abstracts and meta-analytic records',
    meta: 'Source type · Citation linkable',
    icon: BookOpen,
  },
  {
    category: 'Clinical Guidelines',
    detail: 'Established specialty society and practice consensus frameworks',
    meta: 'Publication date · Scope checked',
    icon: FileText,
  },
  {
    category: 'Research References',
    detail: 'Permitted research databases and methodological context',
    meta: 'Access · Respects source terms',
    icon: Scale,
  },
];

const ASSESSMENT_ROWS = [
  { label: 'Source Quality', value: 'Assessed', level: 3 },
  { label: 'Evidence Strength', value: 'Evaluated', level: 3 },
  { label: 'Source Agreement', value: 'Displayed', level: 2 },
];

export function CopilotPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('overview');

  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] bg-gradient-to-br from-brand-mint/70 via-brand-blue/50 to-transparent blur-2xl"
      />

      <div className="overflow-hidden rounded-[22px] border border-brand-border bg-white shadow-[0_24px_60px_-20px_rgba(23,43,58,0.12),0_4px_16px_-6px_rgba(23,43,58,0.05)]">
        {/* Window Top Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border bg-[#F8FCFA] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <img
              src={logoImg}
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain"
            />
            <span className="font-display text-[13px] font-bold tracking-tight text-brand-navy">
              Medikyne Clinical Copilot
            </span>
          </div>
          <span className="text-[11.5px] font-medium text-brand-slate">
            Illustrative Demonstration
          </span>
        </div>

        {/* Clinical Question Header */}
        <div className="border-b border-brand-border px-5 py-4 sm:px-6">
          <p className="text-[11.5px] font-semibold tracking-[0.04em] text-brand-teal-dark">
            Clinical Question
          </p>
          <p className="mt-1 font-display text-[15px] font-semibold leading-snug text-brand-navy sm:text-[16px]">
            &ldquo;Evaluate the evidence for a clinical management approach.&rdquo;
          </p>

          {/* Interactive Module Switcher */}
          <div
            role="tablist"
            aria-label="Preview workspace modules"
            className="mt-4 inline-flex flex-wrap items-center gap-1 rounded-xl bg-brand-pale p-1"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-brand-navy shadow-[0_1px_4px_rgba(23,43,58,0.08)]'
                      : 'text-brand-slate hover:text-brand-navy'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Module Content */}
        <div className="divide-y divide-brand-border/80 bg-white">
          {(activeTab === 'overview' || activeTab === 'evidence') && (
            <div className="px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-[13px] font-bold text-brand-navy">
                  1. Evidence Retrieved
                </h3>
                <span className="text-[11.5px] font-medium text-brand-slate">
                  3 source classes
                </span>
              </div>

              <ul className="mt-3 divide-y divide-brand-border/60">
                {RETRIEVED_SOURCES.map((source) => {
                  const Icon = source.icon;
                  return (
                    <li
                      key={source.category}
                      className="flex items-start gap-3 py-2.5 first:pt-1 last:pb-0"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-pale text-brand-teal-dark">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                          <span className="text-[13px] font-semibold text-brand-navy">
                            {source.category}
                          </span>
                          <span className="text-[11px] text-brand-slate">
                            {source.meta}
                          </span>
                        </div>
                        {activeTab === 'evidence' && (
                          <p className="mt-0.5 text-[12.5px] leading-relaxed text-brand-slate">
                            {source.detail}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {(activeTab === 'overview' || activeTab === 'assessment') && (
            <div className="bg-[#FAFDFC] px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-[13px] font-bold text-brand-navy">
                  2. Evidence Assessment
                </h3>
                <span className="text-[11.5px] font-medium text-brand-teal-dark">
                  Illustrative Evidence Assessment
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {ASSESSMENT_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[130px_1fr_auto] items-center gap-3"
                  >
                    <span className="text-[12.5px] font-medium text-brand-navy">
                      {row.label}
                    </span>
                    <div
                      className="flex items-center gap-1"
                      aria-hidden="true"
                    >
                      {[1, 2, 3, 4].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 flex-1 rounded-full ${
                            step <= row.level
                              ? 'bg-brand-teal/85'
                              : 'bg-brand-border'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="min-w-[68px] text-right text-[11.5px] font-semibold text-brand-teal-dark">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[11.5px] leading-relaxed text-brand-slate">
                Qualitative assessment only. Illustrative indicators do not represent clinically validated probabilities of correctness.
              </p>
            </div>
          )}

          {(activeTab === 'overview' || activeTab === 'summary') && (
            <div className="px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-[13px] font-bold text-brand-navy">
                  3. Clinical Intelligence
                </h3>
                <span className="text-[11.5px] font-medium text-brand-slate">
                  Clinician review required
                </span>
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                <div className="rounded-xl bg-brand-pale/80 p-3">
                  <ClipboardList
                    className="h-3.5 w-3.5 text-brand-teal-dark"
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-[12px] font-semibold leading-snug text-brand-navy">
                    Structured Clinical Summary
                  </p>
                  {activeTab === 'summary' && (
                    <p className="mt-1 text-[11.5px] leading-relaxed text-brand-slate">
                      Synthesised around options, trade-offs, and patient context.
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-brand-blue/80 p-3">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[#1D5E8C]"
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-[12px] font-semibold leading-snug text-brand-navy">
                    Supporting References
                  </p>
                  {activeTab === 'summary' && (
                    <p className="mt-1 text-[11.5px] leading-relaxed text-brand-slate">
                      Key claims remain linked to identifiable source records.
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-[#F5F7F8] p-3">
                  <AlertCircle
                    className="h-3.5 w-3.5 text-brand-slate"
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-[12px] font-semibold leading-snug text-brand-navy">
                    Limitations &amp; Safety
                  </p>
                  {activeTab === 'summary' && (
                    <p className="mt-1 text-[11.5px] leading-relaxed text-brand-slate">
                      Flags caveats, contraindications, and evidence gaps.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
