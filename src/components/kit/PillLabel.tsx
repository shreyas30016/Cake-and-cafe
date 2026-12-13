import type { ReactNode } from 'react';

export interface PillLabelProps {
  children: ReactNode;
  variant?: 'orange' | 'dark' | 'white';
  icon?: ReactNode;
  className?: string;
}

export function PillLabel({
  children,
  variant = 'orange',
  icon,
  className = '',
}: PillLabelProps) {
  const variantClasses =
    variant === 'orange'
      ? 'bg-brand-orange text-charcoal'
      : variant === 'dark'
        ? 'bg-charcoal text-pure-white border border-dark-border'
        : 'bg-pure-white text-charcoal';

  return (
    <span
      data-uppercase-pill="true"
      className={`inline-flex items-center gap-1.5 rounded-full px-gutter-md py-1.5 font-label text-label-sm uppercase tracking-wider ${variantClasses} ${className}`}
    >
      {icon && <span aria-hidden="true" className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
