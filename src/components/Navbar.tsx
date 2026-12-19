import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Clinical Intelligence', href: '#clinical-intelligence' },
  { label: 'Evidence Engine', href: '#evidence-engine' },
  { label: 'Safety & Trust', href: '#safety-trust' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-brand-border shadow-[0_1px_12px_rgba(23,43,58,0.04)]'
          : 'bg-white/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1220px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#platform"
          onClick={handleLinkClick}
          className="whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2"
          aria-label="MEDIKYNE Home"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-[14px] font-medium text-brand-slate hover:text-brand-navy transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-brand-teal transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#clinical-intelligence"
            className="inline-flex items-center justify-center rounded-xl bg-brand-teal px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-teal-dark transition-colors duration-200 shadow-[0_2px_10px_rgba(13,148,136,0.18)] whitespace-nowrap shrink-0"
          >
            Explore Medikyne
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl text-brand-navy hover:bg-brand-pale transition-colors shrink-0"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-brand-border bg-white px-5 pb-6 pt-3">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center border-b border-brand-border/60 text-[15px] font-medium text-brand-navy hover:text-brand-teal-dark transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#clinical-intelligence"
            onClick={handleLinkClick}
            className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-brand-teal px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-teal-dark transition-colors"
          >
            Explore Medikyne
          </a>
        </div>
      )}
    </header>
  );
}
