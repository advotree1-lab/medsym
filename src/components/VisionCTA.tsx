import { ArrowRight } from 'lucide-react';

export function VisionCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-pale/65 to-brand-mint/45 py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="medikyne-grid-backdrop pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_30%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[920px] px-5 text-center sm:px-8">
        <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-brand-teal-dark">
          Clinical Intelligence. Grounded in Evidence.
        </p>

        <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.03em] text-brand-navy">
          The Future of Medicine Is Not AI Replacing Doctors.
          <span className="mt-2 block bg-gradient-to-r from-[#0D9488] via-[#0F766E] to-[#115E59] bg-clip-text text-transparent">
            It&apos;s Doctors Empowered by Better Clinical Intelligence.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-[1.7] text-brand-slate sm:text-[17px]">
          Medikyne is an evolving initiative to bring evidence, reasoning and
          responsible AI closer to everyday clinical practice.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#platform"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-teal px-7 py-3 text-[15px] font-semibold text-white hover:bg-brand-teal-dark transition-colors duration-200 shadow-[0_8px_22px_-8px_rgba(13,148,136,0.5)] whitespace-nowrap shrink-0"
          >
            Explore Medikyne
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
