import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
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

  // Feature first cake as a horizontal split showcase when count is 5 so rows stay symmetrical
  const featureFirstWide = visibleCakes.length === 5;

  return (
    <section
      id="builder"
      className="scroll-mt-14 md:scroll-mt-[72px] bg-cream text-charcoal py-14 md:py-24 overflow-x-clip border-t border-cream-border"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 md:gap-8 min-w-0">
        <SectionHeading
          tone="light"
          title={SITE.builderSection.heading}
          subtitle={`${SITE.builderSection.description} Customise weight and cake message before sending.`}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 items-stretch">
          {visibleCakes.map((cake, idx) => {
            const isFeaturedWide = featureFirstWide && idx === 0;

            if (isFeaturedWide) {
              return (
                <motion.article
                  key={cake.id}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.14 }}
                  className="group col-span-2 min-w-0 rounded-lg bg-pure-white border border-cream-border overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-sm hover:shadow-md transition-shadow duration-state-change"
                >
                  <div className="md:col-span-7 relative h-[210px] sm:h-[260px] md:h-full overflow-hidden bg-warm-cream">
                    <DemoImage
                      imageKey={cake.image}
                      label={cake.name}
                      loading="lazy"
                      fetchPriority="low"
                      sizes="(max-width: 767px) 92vw, 46vw"
                      onBroken={() => markBroken(cake.id)}
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="md:col-span-5 p-4 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full bg-warm-cream text-charcoal px-3 py-1 font-label text-[13px] font-semibold">
                        Signature cake
                      </span>
                      <h3 className="font-headline text-[26px] sm:text-[32px] font-extrabold text-charcoal leading-tight mt-2.5">
                        {cake.name}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-light-on-surface-variant mt-2">
                        Choose 0.5 kg, 1 kg, or 2 kg weight and add your personalised cake message in seconds.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCake(cake)}
                      className="inline-flex items-center justify-center w-full min-h-[44px] rounded-full bg-brand-orange text-charcoal font-label text-label-lg px-5 py-2.5 text-center whitespace-nowrap interactive-press hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
                    >
                      Order cake
                    </button>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={cake.id}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.14 }}
                className="group min-w-0 rounded-lg bg-pure-white border border-cream-border overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-state-change"
              >
                <div className="relative h-[168px] sm:h-[220px] md:h-[235px] w-full overflow-hidden bg-warm-cream">
                  <DemoImage
                    imageKey={cake.image}
                    label={cake.name}
                    loading="lazy"
                    fetchPriority="low"
                    sizes="(max-width: 767px) 45vw, 31vw"
                    onBroken={() => markBroken(cake.id)}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-3 sm:p-4 flex flex-col gap-3 flex-1 justify-between">
                  <h3 className="font-title text-[16px] sm:text-title-md font-bold text-charcoal leading-snug">
                    {cake.name}
                  </h3>

                  <button
                    type="button"
                    onClick={() => setSelectedCake(cake)}
                    className="inline-flex items-center justify-center w-full min-h-[44px] rounded-full bg-brand-orange text-charcoal font-label text-label-sm sm:text-label-lg px-4 py-2 text-center whitespace-nowrap interactive-press hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
                  >
                    Order cake
                  </button>
                </div>
              </motion.article>
            );
          })}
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
