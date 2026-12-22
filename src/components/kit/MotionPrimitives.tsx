import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CakeSlice, Coffee, Flame, Truck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
}

export function RevealBlock({ children, className = '' }: RevealBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(el, {
          y: 16,
          opacity: 0.94,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

const CAFE_PILLARS = [
  { icon: CakeSlice, label: 'Custom Celebration Cakes' },
  { icon: Flame, label: 'Crispy Burgers & Fries' },
  { icon: Coffee, label: 'Thick Shakes & Iced Teas' },
  { icon: Truck, label: 'Home Delivery in Kankavli' },
];

export function HeroMarqueeStrip() {
  return (
    <div
      role="region"
      aria-label="Popular cafe highlights"
      style={{ backgroundColor: '#160F0D' }}
      className="hidden md:block border-y border-dark-border py-3.5"
    >
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-4 divide-x divide-dark-border">
        {CAFE_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-center gap-2.5 px-4 text-[15px] font-medium text-cream"
            >
              <Icon className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
