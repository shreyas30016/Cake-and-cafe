import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/contact';
import { CUSTOMER_MOMENTS, OFFERS } from '../../data/offers';
import { DemoImage, SectionHeading } from '../kit';

export function OffersAndCustomersSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const reduceMotion = useReducedMotion();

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
  }, [updateScrollBounds]);

  const scrollToSlide = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const cardW = firstCard ? firstCard.getBoundingClientRect().width : 320;
    const gap = window.innerWidth >= 768 ? 24 : 16;
    track.scrollBy({
      left: (cardW + gap) * direction,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="offers"
      className="relative overflow-x-clip scroll-mt-16 md:scroll-mt-24 bg-charcoal py-12 md:py-20 border-t border-dark-border"
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="film-grain w-full h-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-12">
        {/* Clean Editorial Offers Section */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            pill="Offers & Delivery"
            title="Fresh Deals & Custom Celebrations"
            subtitle="Order directly on WhatsApp with zero middleman fees."
            rightSlot={
              <div className="sticky top-[62px] md:top-[76px] z-20 inline-flex">
                <a
                  href={buildWhatsAppUrl(OFFERS[0].whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-orange text-charcoal px-gutter-lg py-2.5 font-label text-label-sm interactive-press hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ask Today’s Offers on WhatsApp</span>
                </a>
              </div>
            }
          />

          {/* 3-Column Editorial Ledger with Hairline Dividers (No nested boxy cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-dark-border divide-y md:divide-y-0 md:divide-x divide-dark-border">
            {OFFERS.map((offer, idx) => (
              <article
                key={offer.id}
                className="py-6 md:py-8 md:px-gutter-lg first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col items-start gap-2.5">
                  <span className="font-label text-label-sm uppercase tracking-wider text-brand-orange">
                    {String(idx + 1).padStart(2, '0')} &middot; {offer.badge}
                  </span>
                  <h3 className="font-title text-title-md text-pure-white">
                    {offer.title}
                  </h3>
                  <p className="text-body-sm text-cream/90 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(offer.whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 self-start font-label text-label-sm text-brand-orange hover:text-cream transition-colors duration-state-change group focus-visible:outline-none focus-visible:underline"
                >
                  <span className="border-b border-brand-orange/50 group-hover:border-cream pb-0.5">
                    {offer.ctaLabel}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Happy Customers / Cafe Highlights Draggable Carousel */}
        <div className="flex flex-col gap-6 pt-2 min-w-0">
          <SectionHeading
            pill="Inside the Cafe"
            title="Happy Moments at 7th Heaven"
            subtitle="Swipe or drag through our cozy evenings, fresh pastry counter, and custom celebration cakes."
            rightSlot={
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => canPrev && scrollToSlide(-1)}
                  aria-disabled={!canPrev}
                  aria-label="Previous highlight"
                  className={`w-10 h-10 rounded-lg bg-charcoal-card border border-dark-border text-pure-white flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    !canPrev ? 'opacity-40 cursor-not-allowed' : ''
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => canNext && scrollToSlide(1)}
                  aria-disabled={!canNext}
                  aria-label="Next highlight"
                  className={`w-10 h-10 rounded-lg bg-charcoal-card border border-dark-border text-pure-white flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    !canNext ? 'opacity-40 cursor-not-allowed' : ''
                  }`}
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            }
          />

          <div
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label="Cafe highlights"
            onScroll={updateScrollBounds}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollToSlide(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollToSlide(-1);
              }
            }}
            className="relative flex gap-gutter-md md:gap-gutter-lg overflow-x-auto snap-x snap-mandatory pb-2 touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md"
            style={{ scrollbarWidth: 'none' }}
          >
            {CUSTOMER_MOMENTS.map((moment) => (
              <motion.article
                key={moment.id}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                className="group snap-start shrink-0 w-[84%] sm:w-[48%] lg:w-[36%] flex flex-col gap-3"
              >
                <div className="relative h-56 sm:h-60 rounded-md overflow-hidden bg-charcoal-card border border-dark-border">
                  <DemoImage
                    imageKey={moment.image}
                    label={moment.title}
                    iconKind="cake"
                    className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-surface-enter ease-out-strong group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-pure-white">
                    {moment.title}
                  </h3>
                  <p className="text-body-sm text-cream/85">{moment.caption}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
