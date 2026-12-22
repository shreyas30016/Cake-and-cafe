import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let destroyed = false;
    let rafId = 0;
    let lenisInstance: {
      raf: (t: number) => void;
      on: (event: 'scroll', cb: () => void) => void;
      destroy: () => void;
    } | null = null;

    const initLenis = async () => {
      if (lenisInstance || destroyed) return;
      const [{ default: Lenis }] = await Promise.all([import('lenis')]);
      if (destroyed) return;

      const lenis = new Lenis({
        duration: 1.0,
        smoothWheel: true,
        touchMultiplier: 1.35,
      });
      lenisInstance = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      const loop = (time: number) => {
        if (destroyed) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    };

    const onFirstScrollInput = () => {
      void initLenis();
      window.removeEventListener('wheel', onFirstScrollInput);
      window.removeEventListener('touchstart', onFirstScrollInput);
    };

    window.addEventListener('wheel', onFirstScrollInput, { passive: true, once: true });
    window.addEventListener('touchstart', onFirstScrollInput, { passive: true, once: true });

    return () => {
      destroyed = true;
      window.removeEventListener('wheel', onFirstScrollInput);
      window.removeEventListener('touchstart', onFirstScrollInput);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  return null;
}
