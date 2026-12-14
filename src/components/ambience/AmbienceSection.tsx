import { useRef, useState } from 'react';
import type { DemoImageKey } from '../../data/images';
import { SITE } from '../../data/site';
import { DemoImage, SectionHeading } from '../kit';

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

export function AmbienceSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenIds, setBrokenIds] = useState<Set<string>>(() => new Set());

  const visiblePhotos = INSIDE_PHOTOS.filter((p) => !brokenIds.has(p.id));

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
    track.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
  };

  return (
    <section
      id="ambience"
      className="scroll-mt-14 md:scroll-mt-[72px] bg-charcoal text-cream py-12 md:py-24 border-t border-dark-border overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 md:gap-8 min-w-0">
        <SectionHeading title={SITE.ambienceSection.heading} />

        {/* Mobile / Tablet horizontal swipe row (~80% screen width on phones) */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex lg:hidden gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x pb-1 min-w-0 max-w-full"
          style={{ scrollbarWidth: 'none' }}
        >
          {visiblePhotos.map((slide) => (
            <figure
              key={slide.id}
              className="snap-start shrink-0 w-[80%] sm:w-[48%] rounded-lg overflow-hidden bg-charcoal-card border border-dark-border flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                <DemoImage
                  imageKey={slide.imageKey}
                  label={slide.caption}
                  loading="eager"
                  sizes="(max-width: 639px) 80vw, 48vw"
                  onBroken={() => markBroken(slide.id)}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-[16px] font-medium text-cream leading-snug">
                {slide.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Desktop 3-Photo Bento Gallery: 1 large left spanning 2 rows, 2 stacked right */}
        {visiblePhotos.length > 0 && (
          <div className="hidden lg:grid grid-cols-12 grid-rows-2 gap-5 h-[520px]">
            {visiblePhotos.map((slide, idx) => (
              <figure
                key={`desktop-${slide.id}`}
                className={`rounded-lg overflow-hidden bg-charcoal-card border border-dark-border flex flex-col ${
                  idx === 0 ? 'col-span-7 row-span-2' : 'col-span-5 row-span-1'
                }`}
              >
                <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-charcoal">
                  <DemoImage
                    imageKey={slide.imageKey}
                    label={slide.caption}
                    loading="lazy"
                    sizes={idx === 0 ? '58vw' : '40vw'}
                    onBroken={() => markBroken(slide.id)}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong hover:scale-105"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-[16px] font-medium text-cream leading-snug bg-charcoal-card border-t border-dark-border">
                  {slide.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Pagination Dots */}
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
                  className="w-8 h-8 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-full"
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
    </section>
  );
}
