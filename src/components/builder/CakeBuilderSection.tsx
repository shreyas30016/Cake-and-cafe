import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { CAKE_CATALOG, type CakeCatalogItem } from '../../data/builder';
import { DEMO_IMAGES } from '../../data/images';
import { SITE } from '../../data/site';
import { DemoImage } from '../kit';

const LazyCakeOrderModal = lazy(() =>
  import('./CakeOrderModal').then((m) => ({ default: m.CakeOrderModal }))
);

export function CakeBuilderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedCake, setSelectedCake] = useState<CakeCatalogItem | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Only show cake cards backed by a real image file on disk (never icons or placeholder boxes)
  const visibleCakes = CAKE_CATALOG.filter(
    (cake) => !DEMO_IMAGES[cake.image]?.pendingFallback
  );

  const updateScrollBounds = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, clientWidth, scrollWidth } = track;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollBounds();
    window.addEventListener('resize', updateScrollBounds, { passive: true });
    return () => window.removeEventListener('resize', updateScrollBounds);
  }, [updateScrollBounds, visibleCakes.length]);

  const scrollStep = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const cardW = firstCard ? firstCard.getBoundingClientRect().width : 280;
    const gap = window.innerWidth >= 640 ? 20 : 12;
    const delta = (cardW + gap) * direction;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: delta,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, []);

  useEffect(() => {
    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (selectedCake) return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;

      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const midY = window.innerHeight * 0.5;
      const inView = rect.top <= midY && rect.bottom >= 140;
      if (!inView && !sec.contains(document.activeElement)) return;

      e.preventDefault();
      scrollStep(e.key === 'ArrowRight' ? 1 : -1);
    };

    window.addEventListener('keydown', onWindowKeyDown);
    return () => window.removeEventListener('keydown', onWindowKeyDown);
  }, [scrollStep, selectedCake]);

  return (
    <section
      ref={sectionRef}
      id="builder"
      className="scroll-mt-16 md:scroll-mt-24 bg-cream text-charcoal py-12 md:py-16 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-gutter-md md:px-gutter-xl flex flex-col gap-6 min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal uppercase">
              {SITE.builderSection.heading}
            </h2>
            <p className="text-body-md text-charcoal mt-1">
              {SITE.builderSection.description}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => canPrev && scrollStep(-1)}
              aria-disabled={!canPrev}
              aria-label="Previous cakes"
              className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-pure-white border border-cream-border text-charcoal flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                !canPrev ? 'opacity-40 cursor-not-allowed' : ''
              }`}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => canNext && scrollStep(1)}
              aria-disabled={!canNext}
              aria-label="Next cakes"
              className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-pure-white border border-cream-border text-charcoal flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                !canNext ? 'opacity-40 cursor-not-allowed' : ''
              }`}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Single-row horizontal slider using < / > buttons, arrow keys, or touch swipe */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Our cakes gallery"
          onScroll={updateScrollBounds}
          className="relative flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 touch-pan-y min-w-0 max-w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-lg"
          style={{ scrollbarWidth: 'none' }}
        >
          {visibleCakes.map((cake) => (
            <article
              key={cake.id}
              className="group snap-start shrink-0 w-[68%] sm:w-[46%] md:w-[31.5%] lg:w-[23.5%] rounded-lg bg-pure-white border border-cream-border overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-warm-cream">
                <DemoImage
                  imageKey={cake.image}
                  label={cake.name}
                  iconKind="cake"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-105"
                />
              </div>

              <div className="p-3 sm:p-4 flex flex-col gap-3">
                <h3 className="font-title text-title-md font-bold text-charcoal leading-snug break-words">
                  {cake.name}
                </h3>

                <button
                  type="button"
                  onClick={() => setSelectedCake(cake)}
                  className="inline-flex items-center justify-center gap-1.5 w-full min-h-[44px] rounded-lg bg-brand-orange text-charcoal font-label text-label-sm sm:text-label-lg px-3 py-2 text-center interactive-press hover:bg-warm-cream border border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Order this cake</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCake && (
        <Suspense fallback={null}>
          <LazyCakeOrderModal
            cake={selectedCake}
            onClose={() => setSelectedCake(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
