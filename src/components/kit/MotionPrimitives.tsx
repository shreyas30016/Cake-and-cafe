import { useEffect, useRef, useState, type ReactNode } from 'react';

interface AnimatedHeadlineProps {
  words: Array<{ text: string; accent?: boolean }>;
  className?: string;
}

export function AnimatedHeadlineWords({ words, className = '' }: AnimatedHeadlineProps) {
  return (
    <h1 className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word.text}-${idx}`}
          className="inline-block overflow-hidden align-top mr-[0.22em] last:mr-0"
        >
          <span
            style={{ animationDelay: `${Math.min(idx * 40, 160)}ms` }}
            className={`inline-block animate-headline-word ${
              word.accent ? 'text-brand-orange' : ''
            }`}
          >
            {word.text}
          </span>
        </span>
      ))}
    </h1>
  );
}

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
  'Red Velvet Cake',
  'Chocolate Truffle',
  'Custom Birthday Cakes',
  'Crispy Burgers & Fries',
  'Peach Iced Tea',
  'Thick Chocolate Shake',
  'Home Delivery in Kankavli',
];

export function HeroMarqueeStrip() {
  return (
    <div
      aria-label="Popular cafe highlights"
      className="overflow-hidden border-y border-dark-border bg-charcoal-card py-3"
    >
      <div className="animate-marquee items-center gap-8 whitespace-nowrap">
        {[...MARQUEE_HIGHLIGHTS, ...MARQUEE_HIGHLIGHTS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 font-label text-label-sm font-medium text-cream"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
