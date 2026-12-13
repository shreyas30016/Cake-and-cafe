import type { ReactNode } from 'react';
import { PillLabel } from './PillLabel';

export interface SectionHeadingProps {
  pill: string;
  usePill?: boolean;
  pillVariant?: 'orange' | 'dark' | 'white';
  title: string;
  subtitle?: string;
  scriptAccent?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeading({
  pill,
  usePill = false,
  pillVariant = 'orange',
  title,
  subtitle,
  scriptAccent,
  align = 'left',
  tone = 'dark',
  rightSlot,
  className = '',
}: SectionHeadingProps) {
  const titleColor = tone === 'dark' ? 'text-pure-white' : 'text-charcoal';
  const subColor = tone === 'dark' ? 'text-cream' : 'text-charcoal';
  const eyebrowColor = tone === 'dark' ? 'text-brand-orange' : 'text-deep-brick';

  return (
    <div
      className={`min-w-0 flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg ${
        align === 'center' ? 'items-center text-center' : ''
      } ${className}`}
    >
      <div className={`min-w-0 ${align === 'center' ? 'flex flex-col items-center' : ''}`}>
        {usePill ? (
          <PillLabel variant={pillVariant}>{pill}</PillLabel>
        ) : (
          <span className={`block font-label text-label-lg uppercase tracking-widest ${eyebrowColor}`}>
            {pill}
          </span>
        )}
        <h2
          className={`font-headline text-headline-lg-mobile md:text-headline-lg uppercase mt-1.5 ${titleColor}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`text-body-md mt-1.5 max-w-xl ${subColor}`}>{subtitle}</p>
        )}
      </div>
      {scriptAccent && (
        <p className="font-script text-script-accent text-cream shrink-0">
          {scriptAccent}
        </p>
      )}
      {rightSlot && <div className="min-w-0 max-w-full">{rightSlot}</div>}
    </div>
  );
}
