import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'outline-dark' | 'whatsapp';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  glow?: boolean;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | ActionButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-orange text-charcoal hover:bg-brand-orange-hover focus-visible:ring-2 focus-visible:ring-pure-white',
  whatsapp:
    'bg-brand-orange text-charcoal font-bold hover:bg-brand-orange-hover focus-visible:ring-2 focus-visible:ring-pure-white',
  secondary:
    'border border-cream text-cream hover:bg-cream hover:text-charcoal focus-visible:ring-2 focus-visible:ring-brand-orange',
  dark:
    'bg-charcoal text-pure-white hover:bg-charcoal-card focus-visible:ring-2 focus-visible:ring-charcoal',
  'outline-dark':
    'bg-pure-white border border-charcoal text-charcoal hover:bg-warm-cream focus-visible:ring-2 focus-visible:ring-brand-orange',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-label-sm',
  md: 'px-5 py-2.5 text-label-lg',
  lg: 'px-7 py-3 text-label-lg',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    icon,
    glow = false,
    children,
    className = '',
    ...rest
  } = props;

  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full font-label whitespace-nowrap interactive-press focus-visible:outline-none transition-[transform,background-color,color,border-color,box-shadow] duration-state-change hover:-translate-y-0.5',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    glow ? 'shadow-sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </>
  );

  if (typeof props.href === 'string') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
