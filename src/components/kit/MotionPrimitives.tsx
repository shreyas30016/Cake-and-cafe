import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
}

export function RevealBlock({ children, className = '' }: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      className={`reveal-block ${className}`}
    >
      {children}
    </div>
  );
}

const MARQUEE_HIGHLIGHTS = [
  'FRESH CUSTOM CAKES',
  'CRISPY BURGERS & FRIES',
  'THICK CHOCOLATE SHAKES',
  'BRICK-WALL COZY EVENINGS',
  'HOME DELIVERY IN KANKAVLI',
];

export function HeroMarqueeStrip() {
  return (
    <div
      aria-label="Popular cafe highlights"
      className="hidden md:block overflow-hidden border-y border-brand-orange bg-deep-brick py-2.5"
    >
      <div className="animate-marquee items-center gap-7 whitespace-nowrap">
        {[...MARQUEE_HIGHLIGHTS, ...MARQUEE_HIGHLIGHTS, ...MARQUEE_HIGHLIGHTS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-7 font-headline text-[17px] md:text-[19px] font-bold tracking-wide text-pure-white"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-cream" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
