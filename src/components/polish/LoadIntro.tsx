import { useEffect, useState } from 'react';
import { SITE_ASSETS } from '../../data/images';

export function LoadIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 550);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none logo-intro-fade"
    >
      <div className="logo-intro-scale rounded-full p-1 bg-charcoal/90 border-2 border-brand-orange shadow-orange-glow-lg">
        <img
          src={SITE_ASSETS.logo.src}
          alt=""
          width={SITE_ASSETS.logo.width}
          height={SITE_ASSETS.logo.height}
          className="w-16 h-16 rounded-full object-cover bg-pure-white"
        />
      </div>
    </div>
  );
}
