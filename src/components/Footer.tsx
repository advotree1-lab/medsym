import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Clinical Intelligence', href: '#clinical-intelligence' },
  { label: 'Evidence Engine', href: '#evidence-engine' },
  { label: 'Safety & Trust', href: '#safety-trust' },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-white">
      <div className="mx-auto max-w-[1220px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <a href="#platform" className="inline-flex" aria-label="MEDIKYNE Home">
              <BrandLogo size="sm" />
            </a>
            <p className="mt-3 text-[14px] font-medium text-brand-navy">
              Clinical Intelligence. Grounded in Evidence.
            </p>
            <p className="mt-1 text-[13px] text-brand-slate">
              An evolving clinical AI development initiative.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3 text-[13.5px] font-medium text-brand-slate"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-brand-navy transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-brand-border pt-6 lg:flex-row lg:items-center">
          <p className="max-w-3xl text-[12.5px] leading-relaxed text-brand-slate">
            Medikyne is under development. Demonstration content is not intended
            for independent clinical decision-making. Clinical use requires
            appropriate validation, oversight and regulatory compliance.
          </p>
          <p className="text-[12.5px] font-medium text-brand-slate whitespace-nowrap shrink-0">
            &copy; 2026 MEDIKYNE.
          </p>
        </div>
      </div>
    </footer>
  );
}
