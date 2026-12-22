import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { DemoImageKey } from '../../data/images';
import { SITE } from '../../data/site';
import { DemoImage, SectionHeading } from '../kit';
import { useModalDialog } from '../kit/useModalDialog';

gsap.registerPlugin(ScrollTrigger);

interface CafePhotoSlide {
  id: string;
  imageKey: DemoImageKey;
  caption: string;
}

const INSIDE_PHOTOS: CafePhotoSlide[] = [
  {
    id: 'brick-wall',
    imageKey: 'ambienceBrickWall',
    caption: 'Warm brick wall seating and cozy lights',
  },
  {
    id: 'edison-bulbs',
    imageKey: 'ambienceEdisonBulbs',
    caption: 'Hanging Edison bulbs and green ivy',
  },
  {
    id: 'pastry-counter',
    imageKey: 'ambiencePastryCounter',
    caption: 'Fresh cake and pastry counter',
  },
];

function AmbienceLightboxDialog({
  slides,
  currentIndex,
  onChangeIndex,
  onClose,
}: {
  slides: CafePhotoSlide[];
  currentIndex: number | null;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { dialogRef, handleBackdropClick } = useModalDialog(currentIndex !== null, onClose);

  useEffect(() => {
    if (currentIndex !== null) {
      closeBtnRef.current?.focus();
    }
  }, [currentIndex]);

  if (currentIndex === null || !slides[currentIndex]) return null;
  const activeSlide = slides[currentIndex];
  const prevIdx = (currentIndex - 1 + slides.length) % slides.length;
  const nextIdx = (currentIndex + 1) % slides.length;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="ambience-lightbox-caption"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="cafe-dialog"
      style={{ width: 'min(48rem, calc(100vw - 1.5rem))' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full rounded-xl bg-charcoal-card border border-dark-border shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="relative aspect-[16/10] w-full bg-charcoal">
          <DemoImage
            imageKey={activeSlide.imageKey}
            label={activeSlide.caption}
            loading="eager"
            sizes="90vw"
            className="w-full h-full object-cover"
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo view"
            style={{ backgroundColor: 'rgba(30, 21, 18, 0.88)' }}
            className="absolute top-3 right-3 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-dark-border text-pure-white flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:px-6 sm:py-4 flex items-center justify-between gap-4 border-t border-dark-border bg-charcoal-card">
          <p id="ambience-lightbox-caption" className="text-[16px] font-medium text-cream">
            {activeSlide.caption}
          </p>

          {slides.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onChangeIndex(prevIdx)}
                aria-label="Previous cafe photo"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-dark-border bg-charcoal text-pure-white flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex(nextIdx)}
                aria-label="Next cafe photo"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-dark-border bg-charcoal text-pure-white flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </dialog>
  );
}

export function AmbienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Set<string>>(() => new Set());

  const visiblePhotos = INSIDE_PHOTOS.filter((p) => !brokenIds.has(p.id));

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const photos = section.querySelectorAll<HTMLElement>('.ambience-parallax-media');
        photos.forEach((photo, idx) => {
          gsap.fromTo(
            photo,
            { yPercent: idx === 0 ? -4 : -6 },
            {
              yPercent: idx === 0 ? 4 : 6,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [visiblePhotos.length] }
  );

  const markBroken = (id: string) => {
    setBrokenIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || visiblePhotos.length === 0) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const center = track.scrollLeft + track.clientWidth * 0.4;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - center + card.clientWidth * 0.4);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    if (closest !== activeIndex) setActiveIndex(closest);
  };

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[idx] as HTMLElement | undefined;
    if (!child) return;
    setActiveIndex(idx);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: child.offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="ambience"
      className="scroll-mt-14 md:scroll-mt-[72px] bg-charcoal text-cream py-14 md:py-24 border-t border-dark-border overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 md:gap-8 min-w-0">
        <SectionHeading
          title={SITE.ambienceSection.heading}
          subtitle="Exposed brick walls, warm Edison lighting, and relaxed seating in Kankavli."
        />

        {/* Mobile / Tablet horizontal swipe row */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex lg:hidden gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x pb-1 min-w-0 max-w-full"
          style={{ scrollbarWidth: 'none' }}
        >
          {visiblePhotos.map((slide, idx) => (
            <figure
              key={slide.id}
              className="snap-start shrink-0 w-[82%] sm:w-[48%] rounded-lg overflow-hidden bg-charcoal-card border border-dark-border flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Expand photo: ${slide.caption}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-inset"
              >
                <DemoImage
                  imageKey={slide.imageKey}
                  label={slide.caption}
                  loading="eager"
                  sizes="(max-width: 639px) 82vw, 48vw"
                  onBroken={() => markBroken(slide.id)}
                  className="w-full h-full object-cover"
                />
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: 'rgba(30, 21, 18, 0.78)' }}
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full border border-dark-border text-pure-white"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </button>
              <figcaption className="px-4 py-3 text-[16px] font-medium text-cream leading-snug">
                {slide.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Desktop 3-Photo Bento Gallery with subtle GSAP parallax & interactive lightbox */}
        {visiblePhotos.length > 0 && (
          <div className="hidden lg:grid grid-cols-12 grid-rows-2 gap-5 h-[520px]">
            {visiblePhotos.map((slide, idx) => (
              <figure
                key={`desktop-${slide.id}`}
                className={`group rounded-lg overflow-hidden bg-charcoal-card border border-dark-border flex flex-col hover:border-brand-orange transition-colors duration-state-change ${
                  idx === 0 ? 'col-span-7 row-span-2' : 'col-span-5 row-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Expand photo: ${slide.caption}`}
                  className="relative flex-1 min-h-0 w-full overflow-hidden bg-charcoal text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-inset"
                >
                  <div className="ambience-parallax-media w-full h-[112%] -mt-[6%]">
                    <DemoImage
                      imageKey={slide.imageKey}
                      label={slide.caption}
                      loading="lazy"
                      sizes={idx === 0 ? '58vw' : '40vw'}
                      onBroken={() => markBroken(slide.id)}
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-[1.03]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: 'rgba(30, 21, 18, 0.78)' }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-border text-pure-white"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="px-5 py-3.5 text-[16px] font-medium text-cream leading-snug bg-charcoal-card border-t border-dark-border">
                  {slide.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Mobile/Tablet Pagination Dots (44x44px hit targets) */}
        {visiblePhotos.length > 1 && (
          <div className="flex items-center justify-center gap-1 lg:hidden" role="tablist" aria-label="Cafe photo slides">
            {visiblePhotos.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View photo ${idx + 1}: ${slide.caption}`}
                  onClick={() => scrollToSlide(idx)}
                  className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-full"
                >
                  <span
                    className={`block rounded-full transition-all ${
                      active ? 'w-5 h-2 bg-brand-orange' : 'w-2 h-2 bg-pure-white opacity-40'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <AmbienceLightboxDialog
        slides={visiblePhotos}
        currentIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
