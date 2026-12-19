import { ArrowRight, ChevronDown } from 'lucide-react';
import { CopilotPreview } from './CopilotPreview';

export function HeroSection() {
  return (
    <section
      id="platform"
      className="relative overflow-hidden border-b border-brand-border/70 bg-white"
    >
      <div
        aria-hidden="true"
        className="hero-radial-wash pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="medikyne-grid-backdrop pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_35%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1220px] px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-18 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-brand-teal-dark">
              Next-Generation Clinical AI
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold leading-[1.09] tracking-[-0.03em] text-brand-navy">
              An AI Copilot Built for the Way{' '}
              <span className="bg-gradient-to-r from-[#0D9488] via-[#0F766E] to-[#115E59] bg-clip-text text-transparent">
                Doctors Think.
              </span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[16px] leading-[1.7] text-brand-slate sm:text-[17px]">
              Medikyne brings together capable medical-domain language models,
              medical literature retrieval, clinical guideline intelligence and
              evidence assessment — helping doctors move beyond generated answers
              towards transparent, evidence-informed clinical decisions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#clinical-intelligence"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-teal px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-brand-teal-dark transition-colors duration-200 shadow-[0_6px_18px_-6px_rgba(13,148,136,0.45)] whitespace-nowrap shrink-0"
              >
                Explore Clinical Intelligence
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#evidence-engine"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-white px-6 py-3 text-[14.5px] font-semibold text-brand-navy hover:border-brand-teal/40 hover:bg-brand-pale/60 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Discover the Evidence Engine
                <ChevronDown className="h-4 w-4 text-brand-slate" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-brand-border pt-6 text-[13px] font-medium text-brand-slate">
              <span>Evidence-linked intelligence</span>
              <span aria-hidden="true" className="text-brand-border">
                &middot;
              </span>
              <span>Transparent confidence assessment</span>
              <span aria-hidden="true" className="text-brand-border">
                &middot;
              </span>
              <span>Clinician-in-the-loop</span>
            </div>
          </div>

          {/* Right Product Preview */}
          <div className="lg:col-span-6 lg:pl-4">
            <CopilotPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
