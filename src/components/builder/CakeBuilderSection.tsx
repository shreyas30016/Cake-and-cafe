import { lazy, Suspense, useState } from 'react';
import { CAKE_CATALOG, type CakeCatalogItem } from '../../data/builder';
import { SITE } from '../../data/site';
import { DemoImage, SectionHeading } from '../kit';

const LazyCakeOrderModal = lazy(() =>
  import('./CakeOrderModal').then((m) => ({ default: m.CakeOrderModal }))
);

export function CakeBuilderSection() {
  const [selectedCake, setSelectedCake] = useState<CakeCatalogItem | null>(null);
  const [brokenIds, setBrokenIds] = useState<Set<string>>(() => new Set());

  const visibleCakes = CAKE_CATALOG.filter((cake) => !brokenIds.has(cake.id));

  const markBroken = (id: string) => {
    setBrokenIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <section
      id="builder"
      className="scroll-mt-14 md:scroll-mt-[72px] bg-cream text-charcoal py-12 md:py-24 overflow-x-clip border-t border-cream-border"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 md:gap-8 min-w-0">
        <SectionHeading
          tone="light"
          title={SITE.builderSection.heading}
          subtitle={SITE.builderSection.description}
        />

        {/* 2-column grid on mobile, 4 columns on desktop (no carousel, lazy loaded) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {visibleCakes.map((cake) => (
            <article
              key={cake.id}
              className="group min-w-0 rounded-lg bg-pure-white border border-cream-border overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-t-lg bg-warm-cream">
                <DemoImage
                  imageKey={cake.image}
                  label={cake.name}
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 767px) 45vw, (max-width: 1023px) 30vw, 24vw"
                  onBroken={() => markBroken(cake.id)}
                  className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-105"
                />
              </div>

              <div className="p-3 sm:p-4 flex flex-col gap-2.5">
                <h3 className="font-title text-[17px] sm:text-title-md font-bold text-charcoal leading-snug break-words">
                  {cake.name}
                </h3>

                <button
                  type="button"
                  onClick={() => setSelectedCake(cake)}
                  className="inline-flex items-center justify-center w-full min-h-[44px] rounded-lg bg-brand-orange text-charcoal font-label text-label-sm sm:text-label-lg px-3 py-2 text-center interactive-press hover:bg-warm-cream border border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
                >
                  Order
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
