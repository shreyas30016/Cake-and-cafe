import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Phone, Truck } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { Button, DemoImage, WhatsAppIcon } from '../kit';
import { canRenderWebGL } from '../three/webglSupport';

const LazyHeroCakeCanvas = lazy(() =>
  import('../three/HeroCakeCanvas').then((m) => ({ default: m.HeroCakeCanvas }))
);

export function HeroSection() {
  const [mountDesktop3D, setMountDesktop3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const desktopMq = window.matchMedia('(min-width: 768px)');
    const sync = () => {
      setMountDesktop3D(desktopMq.matches && canRenderWebGL());
    };
    sync();
    desktopMq.addEventListener('change', sync);
    return () => desktopMq.removeEventListener('change', sync);
  }, []);

  const heroPhotoFallback = (
    <DemoImage
      imageKey="heroCake"
      label="Signature 3-tier celebration cake"
      loading="eager"
      fetchPriority="high"
      sizes="(max-width: 767px) 100vw, 500px"
      className="w-full h-full object-cover object-center"
    />
  );

  return (
    <section id="hero" className="relative overflow-hidden bg-charcoal">
      {/* Desktop ambient brick texture + warm atmospheric vignette */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 opacity-[0.14]"
      >
        <DemoImage
          imageKey="ambienceBrickWall"
          altOverride=""
          loading="lazy"
          sizes="100vw"
          className="w-full h-full object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 film-grain"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(112deg, rgba(30,21,18,0.96) 0%, rgba(30,21,18,0.84) 52%, rgba(30,21,18,0.66) 100%)',
        }}
      />

      {/* MOBILE BACKGROUND (< 768px): Full-bleed cozy cafe photo with gradual espresso vignette */}
      <div aria-hidden="true" className="md:hidden absolute inset-0">
        <DemoImage
          imageKey="heroCafeFriends"
          label="Friends laughing and enjoying desserts at 7th Heaven Cafe, Kankavli"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="w-full h-full object-cover object-[50%_14%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(30,21,18,0.02) 0%, rgba(30,21,18,0.08) 44%, rgba(30,21,18,0.72) 64%, rgba(30,21,18,0.95) 81%, rgba(30,21,18,1) 100%)',
          }}
        />
      </div>

      {/* UNIFIED HERO CONTAINER (single semantic H1 across mobile & desktop) */}
      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 md:px-6 min-h-[calc(100svh-56px)] md:min-h-[calc(100vh-112px)] md:max-h-[750px] grid grid-cols-1 md:grid-cols-12 items-end md:items-center gap-8 md:gap-10 pt-24 pb-6 md:py-10">
        {/* Left Copy Column */}
        <div className="md:col-span-6 flex flex-col items-start text-left">
          <p className="hidden md:inline-flex items-center gap-2 text-[14px] font-semibold tracking-wide text-cream">
            <MapPin className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
            <span>Kankavli Fresh Bakery &amp; Cafe</span>
          </p>

          <h1 className="md:mt-3.5 font-headline font-extrabold uppercase text-[38px] sm:text-[44px] md:text-[64px] lg:text-[76px] leading-[1.01] md:leading-[0.95] tracking-[-0.01em] text-pure-white drop-shadow-sm">
            <span className="md:block">CAKES, BURGERS &amp; </span>
            <span className="md:block text-brand-orange">COZY VIBES</span>
          </h1>

          <p className="mt-1 md:mt-2 font-script text-[22px] sm:text-[24px] md:text-[32px] lg:text-[36px] leading-tight text-cream">
            {CONTACT.tagline}
          </p>

          <p
            className="mt-2 md:mt-4 text-[15px] md:text-[18px] leading-relaxed max-w-[460px]"
            style={{ color: 'rgba(255, 244, 232, 0.9)' }}
          >
            Fresh celebration cakes, crispy burgers, thick shakes, and warm brick-wall evenings in{' '}
            {CONTACT.city}. Custom cake orders and home delivery available.
          </p>

          <div className="mt-4 md:mt-7 flex items-center gap-2.5 md:gap-4 w-full md:w-auto">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
              icon={<WhatsAppIcon className="w-4 h-4 md:w-[18px] md:h-[18px]" />}
              className="flex-[1.55] md:flex-none min-w-0 h-[48px] md:h-[52px] min-h-[48px] md:min-h-[52px] px-3.5 md:px-7 text-[14px] sm:text-[15px] md:text-[16px] shadow-orange-glow-sm"
            >
              Order on WhatsApp
            </Button>
            <Button
              href="#menu"
              variant="secondary"
              size="lg"
              style={{
                backgroundColor: 'rgba(30, 21, 18, 0.56)',
              }}
              className="flex-1 md:flex-none min-w-0 h-[48px] md:h-[52px] min-h-[48px] md:min-h-[52px] px-3 md:px-7 text-[14px] sm:text-[15px] md:text-[16px]"
            >
              <span className="md:hidden">See Menu</span>
              <span className="hidden md:inline">Explore Menu</span>
            </Button>
          </div>

          <div
            className="mt-2.5 md:mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[14px] md:text-[15px]"
            style={{ color: 'rgba(255, 244, 232, 0.88)' }}
          >
            <a
              href={CONTACT.phoneHref}
              className="min-h-[44px] inline-flex items-center gap-2 font-semibold text-pure-white hover:text-brand-orange transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
            >
              <Phone className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
              <span>Call {CONTACT.phoneDisplay}</span>
            </a>
            <span className="inline-flex items-center gap-2 text-cream">
              <Truck className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
              <span>Home delivery in {CONTACT.city}</span>
            </span>
          </div>
        </div>

        {/* Right Column (Desktop >= 768px): Existing Interactive 3D Celebration Cake + Floating Cafe Cards */}
        <div className="hidden md:block md:col-span-6 relative px-6 py-4">
          <div className="relative mx-auto max-w-[500px]">
            {/* Main Interactive 3D Cake Stage (untouched 3D canvas + instant photo fallback) */}
            <div
              className="relative h-[390px] lg:h-[440px] rounded-[24px] overflow-hidden border border-dark-border"
              style={{
                background:
                  'linear-gradient(180deg, #2D201B 0%, #1F1613 62%, #19110E 100%)',
                boxShadow: 'var(--shadow-photo-frame)',
              }}
            >
              {mountDesktop3D ? (
                <Suspense fallback={heroPhotoFallback}>
                  <LazyHeroCakeCanvas fallback={heroPhotoFallback} />
                </Suspense>
              ) : (
                heroPhotoFallback
              )}

              <div
                className="pointer-events-none absolute bottom-4 right-4 rounded-xl px-4 py-2.5 border border-dark-border shadow-lg"
                style={{ backgroundColor: 'rgba(22, 15, 13, 0.88)' }}
              >
                <span className="block text-[12px] font-bold tracking-wider text-brand-orange">
                  CUSTOM CELEBRATION CAKES
                </span>
                <span className="block text-[18px] font-bold text-pure-white leading-tight mt-0.5">
                  Made Fresh to Order
                </span>
              </div>
            </div>

            {/* Top-Right Floating Mini-Card */}
            <a
              href="#menu"
              className="group animate-float-up absolute -top-5 -right-5 z-10 w-[154px] rounded-[18px] bg-charcoal-card border border-dark-border p-1.5 shadow-2xl hover:border-brand-orange transition-colors"
            >
              <div className="relative h-[94px] w-full rounded-[12px] overflow-hidden bg-charcoal">
                <DemoImage
                  imageKey="peachIcedTea"
                  label="Iced Teas & Shakes"
                  loading="eager"
                  sizes="154px"
                  className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
              </div>
              <span className="flex items-center justify-between px-1.5 py-1.5 text-[13px] font-semibold text-pure-white">
                <span>Iced Teas &amp; Shakes</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
              </span>
            </a>

            {/* Bottom-Left Floating Mini-Card */}
            <a
              href="#menu"
              className="group animate-float-down absolute -bottom-6 -left-7 z-10 w-[162px] rounded-[18px] bg-charcoal-card border border-dark-border p-1.5 shadow-2xl hover:border-brand-orange transition-colors"
            >
              <div className="relative h-[96px] w-full rounded-[12px] overflow-hidden bg-charcoal">
                <DemoImage
                  imageKey="burgerFries"
                  label="Burgers & Fast Food"
                  loading="eager"
                  sizes="162px"
                  className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
              </div>
              <span className="flex items-center justify-between px-1.5 py-1.5 text-[13px] font-semibold text-pure-white">
                <span>Burgers &amp; Fries</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
