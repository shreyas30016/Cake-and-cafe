import { MapPin, Phone, Truck } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { Button, DemoImage, WhatsAppIcon } from '../kit';

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-charcoal">
      {/* Desktop-only ambient brick backdrop & radial orange glow */}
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
        className="hidden md:block pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 42%, rgba(255,90,0,0.16) 0%, rgba(181,69,43,0.10) 42%, rgba(30,21,18,0.92) 78%)',
        }}
      />

      {/* MOBILE HERO (< 768px): Whole Attractive Full-Bleed Cafe Lifestyle Background */}
      <div className="md:hidden relative min-h-[calc(100svh-56px)] flex flex-col justify-end overflow-hidden bg-charcoal">
        <div aria-hidden="true" className="absolute inset-0">
          <DemoImage
            imageKey="heroCafeFriends"
            label="Friends laughing and enjoying desserts at 7th Heaven Cafe, Kankavli"
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="w-full h-full object-cover object-[50%_18%]"
          />
        </div>

        {/* Bottom-only directional dark gradient scrim keeping faces & Edison interior crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(30,21,18,0.04) 0%, rgba(30,21,18,0.12) 48%, rgba(30,21,18,0.82) 68%, rgba(30,21,18,0.97) 84%, rgba(30,21,18,1) 100%)',
          }}
        />

        <div className="relative z-10 px-5 pt-20 pb-5 flex flex-col items-start text-left">
          <h1 className="font-headline font-extrabold uppercase text-[36px] sm:text-[40px] leading-[1.03] tracking-normal text-pure-white drop-shadow-sm">
            CAKES, BURGERS &amp; <span className="text-brand-orange">COZY VIBES</span>
          </h1>

          <p className="mt-0.5 font-script text-[22px] leading-tight text-brand-orange">
            {CONTACT.tagline}
          </p>

          <p
            className="mt-1.5 text-[15px] leading-snug"
            style={{ color: 'rgba(255, 244, 232, 0.9)' }}
          >
            Fresh celebration cakes, burgers and thick shakes in {CONTACT.city}.
          </p>

          <div className="mt-3.5 flex items-center gap-2.5 w-full">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="md"
              icon={<WhatsAppIcon className="w-4 h-4" />}
              className="flex-[1.35] min-w-0 h-[48px] min-h-[48px] rounded-xl text-[14px] sm:text-[15px] px-3 py-0"
            >
              Order on WhatsApp
            </Button>
            <Button
              href="#menu"
              variant="secondary"
              size="md"
              style={{
                backgroundColor: 'rgba(30, 21, 18, 0.55)',
                borderColor: 'rgba(255, 244, 232, 0.45)',
              }}
              className="flex-1 min-w-0 h-[48px] min-h-[48px] rounded-xl text-[14px] sm:text-[15px] px-2.5 py-0"
            >
              See Menu
            </Button>
          </div>

          <p
            className="mt-2.5 text-[14px] leading-snug"
            style={{ color: 'rgba(255, 244, 232, 0.82)' }}
          >
            <a
              href={CONTACT.phoneHref}
              className="font-semibold text-pure-white underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-brand-orange"
            >
              Call {CONTACT.phoneDisplay}
            </a>{' '}
            · Home delivery in {CONTACT.city}
          </p>
        </div>
      </div>

      {/* DESKTOP HERO (>= 768px): Stitch Desktop Split Collage */}
      <div className="relative z-10 hidden md:flex items-center min-h-[calc(100vh-104px)] max-h-[760px] py-10">
        <div className="max-w-[1200px] mx-auto w-full px-6 grid grid-cols-12 items-center gap-10">
          {/* Left Column */}
          <div className="col-span-6 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange text-charcoal px-4 py-1.5 text-[13px] font-bold tracking-wide shadow-sm">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Kankavli · Fresh Bakery &amp; Cafe</span>
            </div>

            <h1 className="mt-4 font-headline font-extrabold uppercase text-[64px] lg:text-[76px] leading-[0.96] tracking-normal text-pure-white">
              <span className="block">CAKES. BURGERS.</span>
              <span className="block text-brand-orange">COZY VIBES.</span>
            </h1>

            <p className="mt-2 font-script text-[32px] lg:text-[36px] leading-tight text-brand-orange">
              {CONTACT.tagline}
            </p>

            <p className="mt-4 text-[18px] leading-relaxed text-cream max-w-[460px]">
              Fresh celebration cakes, crispy burgers, thick shakes, and warm brick-wall evenings in{' '}
              {CONTACT.city}. Custom cake orders and home delivery available.
            </p>

            <div className="mt-7 flex items-center gap-4">
              <Button
                href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="lg"
                icon={<WhatsAppIcon className="w-[18px] h-[18px]" />}
                className="rounded-full h-[52px] min-h-[52px] px-7 text-[16px] shadow-lg"
              >
                Order on WhatsApp
              </Button>
              <Button
                href="#menu"
                variant="secondary"
                size="lg"
                className="rounded-full h-[52px] min-h-[52px] px-7 text-[16px]"
              >
                Explore Menu
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-[15px] text-cream">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-pure-white hover:text-brand-orange transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <span className="inline-flex items-center gap-2 text-cream">
                <Truck className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
                <span>Home delivery in {CONTACT.city}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Main Rounded Cake Showcase + Floating Corner Mini-Cards */}
          <div className="col-span-6 relative px-6 py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-[36px] blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,90,0,0.28) 0%, rgba(181,69,43,0.16) 55%, rgba(30,21,18,0) 80%)',
              }}
            />

            <div className="relative mx-auto max-w-[500px]">
              {/* Main Hero Cake Card */}
              <div
                className="relative h-[380px] lg:h-[430px] rounded-[24px] overflow-hidden border border-dark-border bg-charcoal-card"
                style={{ boxShadow: 'var(--shadow-photo-frame)' }}
              >
                <DemoImage
                  imageKey="heroCake"
                  label="Signature 3-tier celebration cake"
                  loading="eager"
                  fetchPriority="high"
                  sizes="500px"
                  className="w-full h-full object-cover object-center"
                />

                <div
                  className="absolute bottom-4 right-4 rounded-xl px-4 py-2.5 border border-dark-border shadow-lg"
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
                className="animate-float-up absolute -top-5 -right-5 z-10 w-[148px] rounded-[18px] bg-charcoal-card border border-dark-border p-1.5 shadow-2xl hover:border-brand-orange transition-colors"
              >
                <div className="relative h-[92px] w-full rounded-[12px] overflow-hidden bg-charcoal">
                  <DemoImage
                    imageKey="peachIcedTea"
                    label="Iced Teas & Shakes"
                    loading="eager"
                    sizes="148px"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="block text-center text-[13px] font-semibold text-pure-white py-1.5">
                  Iced Teas &amp; Shakes
                </span>
              </a>

              {/* Bottom-Left Floating Mini-Card */}
              <a
                href="#menu"
                className="animate-float-down absolute -bottom-5 -left-5 z-10 w-[158px] rounded-[18px] bg-charcoal-card border border-dark-border p-1.5 shadow-2xl hover:border-brand-orange transition-colors"
              >
                <div className="relative h-[96px] w-full rounded-[12px] overflow-hidden bg-charcoal">
                  <DemoImage
                    imageKey="burgerFries"
                    label="Burgers & Fast Food"
                    loading="eager"
                    sizes="158px"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="block text-center text-[13px] font-semibold text-pure-white py-1.5">
                  Burgers &amp; Fast Food
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
