import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Scale,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';

const EVIDENCE_CATEGORIES = [
  'PubMed',
  'Clinical Practice Guidelines',
  'Peer-reviewed Medical Literature',
  'Permitted Research Databases',
];

const TRACEABLE_RECORDS = [
  {
    type: 'Indexed Literature Record',
    title: '[Illustrative publication title linked to claim]',
    sourceMeta: 'PubMed record · Publication date shown · Direct source link',
    relation: 'Supports background context',
  },
  {
    type: 'Clinical Practice Guideline',
    title: '[Illustrative guideline recommendation section]',
    sourceMeta: 'Issuing body · Revision year shown · Scope notes',
    relation: 'Informs management options',
  },
  {
    type: 'Permitted Research Database',
    title: '[Illustrative evidence summary abstract]',
    sourceMeta: 'Accessible metadata · Citation preserved · Terms respected',
    relation: 'Highlights methodological limits',
  },
];

const ASSESSMENT_DIMENSIONS = [
  {
    title: 'Evidence Strength',
    note: 'Reflects study design tier and overall body of retrieved literature.',
  },
  {
    title: 'Source Reliability',
    note: 'Distinguishes peer-reviewed guidelines from preliminary or secondary sources.',
  },
  {
    title: 'Source Agreement',
    note: 'Surfaces where guidelines align and where recommendations diverge.',
  },
  {
    title: 'Clinical Applicability',
    note: 'Considers how retrieved evidence relates to the specific clinical context.',
  },
];

const COPILOT_HIGHLIGHTS = [
  'Medical-domain reasoning support',
  'Structured clinical responses',
  'Guideline-linked explanations',
  'Drug interaction and safety considerations',
  'Transparent references and limitations',
  'Clinician-controlled decisions',
];

export function PillarsSection() {
  const [evidenceState, setEvidenceState] = useState<'consistent' | 'conflicting'>(
    'consistent'
  );

  return (
    <section
      id="clinical-intelligence"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-brand-teal-dark">
            Three Core Intelligence Pillars
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.1vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.025em] text-brand-navy">
            Designed Around Evidence, Assessment, and Clinical Reasoning.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.68] text-brand-slate">
            Rather than relying on a single ungrounded response, Medikyne
            organises clinical AI into three transparent capabilities that work
            together for practicing clinicians.
          </p>
        </div>

        <div className="mt-14 space-y-12 lg:space-y-16">
          {/* PILLAR 01 — MEDICAL EVIDENCE RETRIEVAL */}
          <article
            id="evidence-engine"
            className="grid items-stretch gap-8 overflow-hidden rounded-[24px] border border-brand-border bg-brand-pale/45 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11"
          >
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-teal-dark shadow-[0_1px_4px_rgba(23,43,58,0.06)]">
                    <FileSearch className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[12px] font-medium tracking-[0.06em] uppercase text-brand-teal-dark">
                    Pillar 01 &middot; Medical Evidence Retrieval
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[clamp(1.55rem,2.4vw,2.05rem)] font-bold leading-[1.18] tracking-[-0.02em] text-brand-navy">
                  Research Meets Clinical Practice.
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.7] text-brand-slate">
                  Retrieve and connect relevant medical literature, research
                  publications and established clinical guidelines to support
                  clinical questions.
                </p>

                <div className="mt-7 border-t border-brand-border pt-6">
                  <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-brand-navy">
                    Source Categories
                  </p>
                  <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {EVIDENCE_CATEGORIES.map((category) => (
                      <li
                        key={category}
                        className="flex items-start gap-2.5 text-[14px] font-medium text-brand-navy"
                      >
                        <BookOpen
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-dark"
                          aria-hidden="true"
                        />
                        <span>{category}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-7 text-[13px] leading-relaxed text-brand-slate">
                Important claims connect back to identifiable supporting
                sources. Retrieval respects licensing boundaries and does not
                imply unrestricted full-text access to subscription databases.
              </p>
            </div>

            {/* Visual Traceability Panel */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-3.5">
                  <span className="font-display text-[13.5px] font-bold text-brand-navy">
                    Source Traceability Structure
                  </span>
                  <span className="text-[11.5px] font-medium text-brand-slate">
                    Illustrative record format
                  </span>
                </div>

                <ul className="divide-y divide-brand-border/75">
                  {TRACEABLE_RECORDS.map((record) => (
                    <li key={record.type} className="py-4 last:pb-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[11.5px] font-semibold text-brand-teal-dark">
                            {record.type}
                          </p>
                          <p className="mt-1 font-display text-[14px] font-semibold text-brand-navy">
                            {record.title}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-brand-slate"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1.5 text-[12px] text-brand-slate">
                        {record.sourceMeta}
                      </p>
                      <p className="mt-1 text-[12px] font-medium text-brand-navy/80">
                        Role: {record.relation}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* PILLAR 02 — EVIDENCE & CONFIDENCE INTELLIGENCE */}
          <article className="grid items-stretch gap-8 overflow-hidden rounded-[24px] border border-brand-border bg-brand-blue/50 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11">
            {/* Visual Assessment Interface */}
            <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6">
              <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border pb-4">
                  <div>
                    <h4 className="font-display text-[14px] font-bold text-brand-navy">
                      Evidence Assessment
                    </h4>
                    <p className="text-[11.5px] text-brand-slate">
                      Illustrative qualitative interface
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label="Toggle evidence scenario"
                    className="inline-flex rounded-lg bg-[#F1F5F8] p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setEvidenceState('consistent')}
                      aria-pressed={evidenceState === 'consistent'}
                      className={`rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        evidenceState === 'consistent'
                          ? 'bg-white text-brand-navy shadow-[0_1px_3px_rgba(23,43,58,0.08)]'
                          : 'text-brand-slate hover:text-brand-navy'
                      }`}
                    >
                      Assessed
                    </button>
                    <button
                      type="button"
                      onClick={() => setEvidenceState('conflicting')}
                      aria-pressed={evidenceState === 'conflicting'}
                      className={`rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        evidenceState === 'conflicting'
                          ? 'bg-white text-brand-navy shadow-[0_1px_3px_rgba(23,43,58,0.08)]'
                          : 'text-brand-slate hover:text-brand-navy'
                      }`}
                    >
                      Uncertainty
                    </button>
                  </div>
                </div>

                {evidenceState === 'consistent' ? (
                  <dl className="divide-y divide-brand-border/75">
                    {[
                      { label: 'Source Quality', status: 'Assessed', segments: 3 },
                      { label: 'Guideline Agreement', status: 'Evaluated', segments: 3 },
                      { label: 'Evidence Freshness', status: 'Displayed', segments: 3 },
                      { label: 'Clinical Applicability', status: 'Context-dependent', segments: 2 },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <dt className="text-[13.5px] font-medium text-brand-navy">
                          {row.label}
                        </dt>
                        <dd className="flex items-center gap-3">
                          <span
                            className="flex w-20 items-center gap-1"
                            aria-hidden="true"
                          >
                            {[1, 2, 3, 4].map((step) => (
                              <span
                                key={step}
                                className={`h-1.5 flex-1 rounded-full ${
                                  step <= row.segments
                                    ? 'bg-brand-teal'
                                    : 'bg-brand-border'
                                }`}
                              />
                            ))}
                          </span>
                          <span className="min-w-[116px] text-right text-[12.5px] font-semibold text-brand-teal-dark">
                            {row.status}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <div className="py-5">
                    <div className="rounded-xl border border-[#E6D5B8] bg-[#FFFBF2] p-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6700]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display text-[14px] font-bold text-[#6E4900]">
                            Insufficient or conflicting evidence.
                          </p>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-[#7A540B]">
                            When retrieved guidelines diverge or available
                            studies lack relevance to the clinical question,
                            Medikyne is designed to surface uncertainty directly
                            rather than presenting a falsely conclusive answer.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-brand-border pt-3.5 text-[12px] text-brand-slate">
                      <span>Recommended next step</span>
                      <span className="font-semibold text-brand-navy">
                        Direct clinician verification
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-3 border-t border-brand-border pt-3.5 text-[12px] leading-relaxed text-brand-slate">
                  <strong className="font-semibold text-brand-navy">
                    Important distinction:
                  </strong>{' '}
                  Evidence confidence differs from language model confidence and
                  actual clinical correctness. Qualitative states are used
                  instead of unvalidated percentages.
                </div>
              </div>
            </div>

            <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1D5E8C] shadow-[0_1px_4px_rgba(23,43,58,0.06)]">
                    <Scale className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[12px] font-medium tracking-[0.06em] uppercase text-[#1D5E8C]">
                    Pillar 02 &middot; Evidence &amp; Confidence Intelligence
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[clamp(1.55rem,2.4vw,2.05rem)] font-bold leading-[1.18] tracking-[-0.02em] text-brand-navy">
                  Know the Strength Behind the Answer.
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.7] text-brand-slate">
                  Go beyond a generated response. Assess the quality,
                  consistency, relevance and limitations of the evidence
                  supporting it.
                </p>

                <div className="mt-7 grid gap-4 border-t border-[#D7E6F2] pt-6 sm:grid-cols-2">
                  {ASSESSMENT_DIMENSIONS.map((dim) => (
                    <div key={dim.title}>
                      <h4 className="font-display text-[14px] font-bold text-brand-navy">
                        {dim.title}
                      </h4>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-brand-slate">
                        {dim.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* PILLAR 03 — MEDICAL-DOMAIN AI COPILOT */}
          <article className="grid items-stretch gap-8 overflow-hidden rounded-[24px] border border-brand-border bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-pale text-brand-teal-dark">
                    <Stethoscope className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[12px] font-medium tracking-[0.06em] uppercase text-brand-teal-dark">
                    Pillar 03 &middot; Medical-Domain AI Copilot
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[clamp(1.55rem,2.4vw,2.05rem)] font-bold leading-[1.18] tracking-[-0.02em] text-brand-navy">
                  AI Designed Around Clinical Reasoning.
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.7] text-brand-slate">
                  A specialised doctor-facing AI experience that uses capable
                  language models together with retrieved medical evidence and
                  structured clinical context.
                </p>

                <ul className="mt-7 grid gap-3 border-t border-brand-border pt-6 sm:grid-cols-2">
                  {COPILOT_HIGHLIGHTS.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-[14px] font-medium text-brand-navy"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="rounded-2xl bg-gradient-to-br from-brand-pale via-[#F8FCFB] to-brand-blue/65 p-6 sm:p-8 border border-brand-border/80">
                <p className="font-display text-[21px] font-bold leading-[1.32] tracking-[-0.02em] text-brand-navy sm:text-[23px]">
                  &ldquo;Built for clinical workflows. Grounded in medical
                  evidence. Designed with doctors in mind.&rdquo;
                </p>

                <div className="mt-7 divide-y divide-brand-border/80 border-t border-brand-border/80">
                  {[
                    {
                      step: 'Context',
                      desc: 'Structures clinical questions around relevant variables and patient safety considerations.',
                    },
                    {
                      step: 'Synthesis',
                      desc: 'Connects guideline-linked explanations alongside transparent caveats and limitations.',
                    },
                    {
                      step: 'Oversight',
                      desc: 'Supports clinical review without replacing physician judgment or authority.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="grid grid-cols-[88px_1fr] gap-3 py-3.5 last:pb-0"
                    >
                      <span className="text-[12.5px] font-bold text-brand-teal-dark">
                        {item.step}
                      </span>
                      <span className="text-[13.5px] leading-relaxed text-brand-slate">
                        {item.desc}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-2.5 border-t border-brand-border/80 pt-4 text-[12.5px] text-brand-slate">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-slate"
                    aria-hidden="true"
                  />
                  <span>
                    Developing medical-domain AI system. Not cleared or approved
                    as a regulated medical device.
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
