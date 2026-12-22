import type { ReactNode } from 'react';

export interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  tone?: 'dark' | 'light';
  rightSlot?: ReactNode;
  className?: string;
  uppercaseLabel?: string;
}

export function SectionHeading({
  title,
  subtitle,
  tone = 'dark',
  rightSlot,
  className = '',
  uppercaseLabel,
}: SectionHeadingProps) {
  const titleColor = tone === 'dark' ? 'text-pure-white' : 'text-charcoal';
  const subColor = tone === 'dark' ? 'text-cream' : 'text-charcoal';

  const labelColor = tone === 'dark' ? 'text-brand-orange' : 'text-deep-brick';

  return (
    <div
      className={`min-w-0 flex flex-col lg:flex-row lg:items-end justify-between gap-4 ${className}`}
    >
      <div className="min-w-0">
        {uppercaseLabel && (
          <span
            data-uppercase-pill="true"
            className={`inline-block font-label text-label-sm uppercase tracking-wider mb-1 ${labelColor}`}
          >
            {uppercaseLabel}
          </span>
        )}
        <h2
          className={`font-headline text-headline-lg-mobile md:text-headline-lg ${titleColor}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`text-body-md mt-1.5 max-w-xl ${subColor}`}>{subtitle}</p>
        )}
      </div>
      {rightSlot && <div className="min-w-0 max-w-full">{rightSlot}</div>}
    </div>
  );
}
