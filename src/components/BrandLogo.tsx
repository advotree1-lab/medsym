import logoImg from '../assets/medikyne-logo.png';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const iconClass = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textClass =
    size === 'sm'
      ? 'text-[17px] tracking-[0.06em]'
      : 'text-[18px] tracking-[0.06em]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src={logoImg}
        alt="MEDIKYNE logo"
        className={`${iconClass} object-contain shrink-0 select-none`}
        draggable={false}
      />
      <span
        className={`font-display font-extrabold text-brand-navy leading-none ${textClass}`}
      >
        MEDIKYNE
      </span>
    </span>
  );
}
