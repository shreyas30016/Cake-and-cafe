import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { DemoImageKey } from '../../data/images';
import { SITE } from '../../data/site';
import { DemoImage, SectionHeading } from '../kit';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface AmbienceFrame {
  id: string;
  imageKey: DemoImageKey;
  caption: string;
  tiltClass: string;
  parallaxY: number;
}

const AMBIENCE_FRAMES: AmbienceFrame[] = [
  {
    id: 'edison-bulbs',
    imageKey: 'ambienceEdisonBulbs',
    caption: 'Hanging Edison Bulbs & Brick Wall',
    tiltClass: '-rotate-2',
    parallaxY: -18,
  },
  {
    id: 'brick-wall',
    imageKey: 'ambienceBrickWall',
    caption: 'Glowing Wall & Framed Memories',
    tiltClass: 'rotate-2 md:rotate-1',
    parallaxY: 14,
  },
  {
    id: 'pastry-counter',
    imageKey: 'ambiencePastryCounter',
    caption: 'Glass Pastry Counter & Desserts',
    tiltClass: '-rotate-1',
    parallaxY: -12,
  },
];

export function AmbienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (bgRef.current && sectionRef.current) {
          gsap.fromTo(
            bgRef.current,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }

        const frames = gsap.utils.toArray<HTMLElement>('[data-ambience-frame]', sectionRef.current);
        frames.forEach((frame, idx) => {
          const offset = AMBIENCE_FRAMES[idx]?.parallaxY ?? 0;
          gsap.fromTo(
            frame,
            { y: -offset },
            {
              y: offset,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="ambience"
      className="scroll-mt-16 md:scroll-mt-24 relative overflow-hidden bg-deep-brick py-10 md:py-16"
    >
      {/* Parallax Brick Wall Backdrop */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute -inset-y-8 inset-x-0 will-change-transform"
      >
        <DemoImage
          imageKey="ambienceBrickWall"
          label="7th Heaven Brick Wall Ambience"
          iconKind="food"
          className="w-full h-full object-cover opacity-30"
          fallbackClassName="opacity-30"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-deep-brick/55 to-charcoal/85"
      />
      <div aria-hidden="true" className="film-grain" />

      {/* Warm Flickering Edison Bulb Glows (CSS compositor animation) */}
      <div
        aria-hidden="true"
        className="bulb-flicker absolute -top-16 left-1/4 w-64 h-64 rounded-full bulb-glow pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="bulb-flicker absolute -top-20 right-1/4 w-72 h-72 rounded-full bulb-glow pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-5 md:gap-10">
        <SectionHeading
          pill={SITE.ambienceSection.eyebrow}
          title={SITE.ambienceSection.heading}
          scriptAccent={SITE.ambienceSection.scriptNote}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-gutter-lg items-stretch">
          {AMBIENCE_FRAMES.slice(0, 1).map((frame) => (
            <figure
              key={frame.id}
              data-ambience-frame
              className="md:col-span-7 rounded-md md:rounded-lg bg-pure-white p-2 md:p-3.5 shadow-photo-frame flex flex-col justify-between transition-transform duration-surface-enter ease-out-strong md:-rotate-1 hover:rotate-0"
            >
              <div className="relative h-56 sm:h-72 md:h-96 overflow-hidden rounded-sm md:rounded-md bg-charcoal">
                <DemoImage
                  imageKey={frame.imageKey}
                  label={frame.caption}
                  iconKind="food"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-3 text-left font-label text-label-lg text-charcoal">
                {frame.caption}
              </figcaption>
            </figure>
          ))}

          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-4">
            {AMBIENCE_FRAMES.slice(1).map((frame, idx) => (
              <figure
                key={frame.id}
                data-ambience-frame
                className={`rounded-md md:rounded-lg bg-pure-white p-1.5 md:p-3 shadow-photo-frame transition-transform duration-surface-enter ease-out-strong hover:rotate-0 ${
                  idx === 0 ? 'md:rotate-1' : 'md:-rotate-1'
                }`}
              >
                <div className="relative h-32 sm:h-40 md:h-40 overflow-hidden rounded-sm md:rounded-md bg-charcoal">
                  <DemoImage
                    imageKey={frame.imageKey}
                    label={frame.caption}
                    iconKind="food"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-2 md:pt-2.5 text-center md:text-left font-label text-label-sm text-charcoal">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
