import { useEffect, useRef } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { SITE } from '../../data/site';
import { Button, DemoImage, PillLabel } from '../kit';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let ctxRevert: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !bgRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.from('[data-hero-reveal]', {
            y: 12,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform',
          });
          gsap.to(bgRef.current, {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }, sectionRef);
        ctxRevert = () => ctx.revert();
      }
    );

    return () => {
      cancelled = true;
      ctxRevert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-hidden bg-charcoal px-gutter-md md:px-0 pt-3 pb-4 md:py-16"
    >
      {/* Parallax full-width cafe brick-wall background photo */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute -inset-y-8 inset-x-0 will-change-transform"
      >
        <DemoImage
          imageKey="ambienceBrickWall"
          label="7th Heaven Cafe, Kankavli"
          loading="eager"
          fetchPriority="high"
          iconKind="food"
          className="w-full h-full object-cover opacity-80 md:opacity-90"
          fallbackClassName="opacity-80"
        />
      </div>

      {/* Soft readability scrim only behind text; brick wall stays bright and sharp on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-charcoal/70 to-charcoal/90 md:bg-gradient-to-r md:from-charcoal/95 md:via-charcoal/75 md:via-50% md:to-charcoal/10"
      />
      <div aria-hidden="true" className="absolute inset-0 film-grain" />

      <div className="relative z-10 max-w-7xl mx-auto md:px-gutter-xl flex flex-col items-center text-center gap-3 md:grid md:grid-cols-12 md:items-center md:text-left md:gap-gutter-xl">
        {/* Left / Top Copy Column */}
        <div className="md:col-span-7 flex flex-col items-center md:items-start gap-2 md:gap-4">
          <div data-hero-reveal className="flex flex-col items-center md:items-start gap-1.5 md:gap-3">
            <PillLabel variant="orange" icon={<MapPin className="w-3.5 h-3.5" />}>
              {SITE.hero.pill}
            </PillLabel>

            <div>
              <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-pure-white uppercase tracking-tight">
                <span className="block">{SITE.hero.headlineLine1}</span>
                <span className="block text-brand-orange">{SITE.hero.headlineLine2}</span>
              </h1>
              <p className="font-script text-[28px] leading-[34px] md:text-script-accent text-cream mt-0.5 md:mt-1.5">
                {SITE.hero.scriptTagline}
              </p>
            </div>
          </div>

          <p
            data-hero-reveal
            className="text-body-sm md:text-body-md text-cream max-w-lg"
          >
            {SITE.hero.description}
          </p>

          {/* Desktop CTAs + Trust Bar */}
          <div data-hero-reveal className="hidden md:flex flex-col items-start gap-3 pt-1">
            <div className="flex items-center gap-4">
              <Button
                href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="lg"
                glow
                icon={<MessageCircle className="w-4 h-4" />}
              >
                {SITE.hero.primaryCta}
              </Button>
              <Button href="#menu" variant="secondary" size="lg">
                {SITE.hero.secondaryCta}
              </Button>
            </div>

            <div
              aria-label="Quick cafe info"
              className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full bg-charcoal/80 border border-dark-border/80 px-3.5 py-1.5 text-label-sm font-label text-cream"
            >
              <a
                href={CONTACT.phoneHref}
                className="text-pure-white underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-brand-orange transition-colors"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-cream/50">|</span>
              <span>Home delivery available</span>
              <span aria-hidden="true" className="text-cream/50">|</span>
              <span>{CONTACT.city}</span>
              <span aria-hidden="true" className="text-cream/50">|</span>
              <span>{CONTACT.openingHoursShort}</span>
            </div>
          </div>
        </div>

        {/* Right / Middle: 3 Overlapping Rounded Collage Photos tilted 2-3 deg */}
        <div
          data-hero-reveal
          className="md:col-span-5 w-full flex items-center justify-center py-1 md:py-4"
        >
          <div className="relative w-full max-w-[272px] sm:max-w-[340px] h-[156px] sm:h-[200px] md:max-w-[420px] md:h-[360px] flex items-center justify-center">
            {/* Top-right: Peach Iced Tea (+2 deg) */}
            <div className="absolute right-0 top-1 md:right-2 md:top-2 z-10 w-[104px] h-[104px] sm:w-[130px] sm:h-[130px] md:w-[172px] md:h-[172px] rounded-lg overflow-hidden border-2 border-pure-white/90 shadow-photo-frame rotate-2 transition-transform duration-surface-enter ease-out-strong hover:scale-105 hover:rotate-0">
              <DemoImage
                imageKey="peachIcedTea"
                label="Peach Iced Tea"
                loading="eager"
                iconKind="drink"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Centerpiece: Hero Celebration Cake (-2 deg) */}
            <div className="relative z-20 w-[136px] h-[136px] sm:w-[176px] sm:h-[176px] md:w-[244px] md:h-[244px] rounded-xl overflow-hidden border-2 border-pure-white shadow-photo-frame -rotate-2 transition-transform duration-surface-enter ease-out-strong hover:scale-105 hover:rotate-0">
              <DemoImage
                imageKey="heroCake"
                label="7th Heaven Celebration Cake"
                loading="eager"
                fetchPriority="high"
                iconKind="cake"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom-left: Burger & Fries (+3 deg) */}
            <div className="absolute left-0 bottom-0 md:left-0 md:bottom-2 z-30 w-[108px] h-[108px] sm:w-[136px] sm:h-[136px] md:w-[180px] md:h-[180px] rounded-lg overflow-hidden border-2 border-pure-white/90 shadow-photo-frame rotate-3 transition-transform duration-surface-enter ease-out-strong hover:scale-105 hover:rotate-0">
              <DemoImage
                imageKey="burgerFries"
                label="Crispy Burger & Fries"
                loading="eager"
                iconKind="food"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mobile CTAs + Trust Bar (visible above fold on 360px phone) */}
        <div className="flex md:hidden flex-col items-center gap-2 w-full">
          <div className="grid grid-cols-2 gap-2.5 w-full">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              variant="primary"
              size="md"
              glow
              className="px-3 text-label-sm"
            >
              {SITE.hero.primaryCta}
            </Button>
            <Button
              href="#menu"
              variant="secondary"
              size="md"
              className="px-3 text-label-sm"
            >
              {SITE.hero.secondaryCta}
            </Button>
          </div>

          <div
            aria-label="Quick cafe info"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-lg bg-charcoal/85 border border-dark-border/80 px-2.5 py-1.5 text-label-sm font-label text-cream leading-tight w-full"
          >
            <a
              href={CONTACT.phoneHref}
              className="text-pure-white underline decoration-brand-orange decoration-2 underline-offset-2"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-cream/50">|</span>
            <span>Home delivery available</span>
            <span aria-hidden="true" className="text-cream/50">|</span>
            <span>{CONTACT.city}</span>
            <span aria-hidden="true" className="text-cream/50">|</span>
            <span>{CONTACT.openingHoursShort}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
