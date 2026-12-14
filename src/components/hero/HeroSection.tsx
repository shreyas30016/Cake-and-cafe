import { CheckCircle2, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { SITE } from '../../data/site';
import { AnimatedHeadlineWords, Button, DemoImage, WhatsAppIcon } from '../kit';

const HEADLINE_WORDS = [
  { text: 'A' },
  { text: 'slice' },
  { text: 'of' },
  { text: 'happiness', accent: true },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-charcoal min-h-[calc(100svh-60px)] md:min-h-[calc(100svh-104px)] flex items-center px-5 py-4 md:py-14"
    >
      {/* Full-width Cafe Brick-Wall Backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <DemoImage
          imageKey="ambienceBrickWall"
          label="7th Heaven Cafe, Kankavli"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Directional Dark Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(30,21,18,0.85) 0%, rgba(30,21,18,0.74) 48%, rgba(30,21,18,0.40) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(30,21,18,0.86) 0%, rgba(30,21,18,0.68) 52%, rgba(30,21,18,0.34) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 items-center gap-5 md:gap-10">
        {/* Left-aligned Copy & Actions */}
        <div className="md:col-span-6 lg:col-span-7 flex flex-col items-start text-left gap-2.5 sm:gap-4 md:gap-5">
          <AnimatedHeadlineWords
            words={HEADLINE_WORDS}
            className="font-headline font-extrabold text-[42px] sm:text-[48px] md:text-[72px] leading-[1.03] tracking-normal text-pure-white drop-shadow-sm"
          />

          <p className="text-[16px] md:text-[18px] leading-snug text-cream max-w-lg">
            {SITE.hero.description}
          </p>

          {/* Stacked Full-Width Buttons on Mobile / Inline Row on Desktop */}
          <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto pt-0.5">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
              icon={<WhatsAppIcon className="w-[18px] h-[18px]" />}
              className="w-full sm:w-auto min-h-[46px]"
            >
              {SITE.hero.primaryCta}
            </Button>
            <Button
              href="#menu"
              variant="secondary"
              size="lg"
              style={{ backgroundColor: 'rgba(30, 21, 18, 0.35)' }}
              className="w-full sm:w-auto min-h-[46px]"
            >
              {SITE.hero.secondaryCta}
            </Button>
          </div>

          {/* Plain 2-Line Trust Info */}
          <div className="flex flex-col items-start text-[15px] sm:text-[16px] leading-snug text-cream">
            <a
              href={CONTACT.phoneHref}
              className="font-semibold text-pure-white underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-brand-orange"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <span className="text-cream">Home delivery in {CONTACT.city}</span>
          </div>
        </div>

        {/* Aura-style Layered Hero Collage with Floating Photos & Badges */}
        <div className="md:col-span-6 lg:col-span-5 relative mx-auto w-full max-w-[440px] px-2 sm:px-5 md:px-6">
          {/* Warm ambient glow behind collage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[36px] blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,90,0,0.34) 0%, rgba(181,69,43,0.20) 55%, rgba(30,21,18,0) 80%)',
            }}
          />

          <div className="relative mx-auto">
            {/* Main Celebration Cake Frame */}
            <div
              className="relative h-[200px] sm:h-[260px] md:h-[420px] rounded-[24px] overflow-hidden border-2 border-cream bg-charcoal-card"
              style={{ boxShadow: 'var(--shadow-photo-frame)' }}
            >
              <DemoImage
                imageKey="heroCake"
                label="Signature 3-tier celebration cake"
                loading="eager"
                sizes="(max-width: 767px) 84vw, 34vw"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Top-left floating badge */}
            <div className="animate-float-badge absolute top-2.5 left-1 sm:-left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-pure-white px-3 py-1.5 font-label text-label-sm font-semibold text-charcoal shadow-lg border border-cream-border">
              <CheckCircle2 className="w-4 h-4 text-veg-green shrink-0" aria-hidden="true" />
              <span>Fresh custom cakes</span>
            </div>

            {/* Floating square photo 1 (top-right) */}
            <div className="animate-float-up absolute top-7 right-0 sm:-right-4 z-10 h-20 w-20 sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-[18px] overflow-hidden border-[3px] border-cream bg-charcoal-card shadow-xl">
              <DemoImage
                imageKey="burgerFries"
                label="Crispy burger and golden fries"
                loading="eager"
                sizes="128px"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating square photo 2 (bottom-left) */}
            <div className="animate-float-down absolute bottom-7 left-0 sm:-left-4 z-10 h-20 w-20 sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-[18px] overflow-hidden border-[3px] border-cream bg-charcoal-card shadow-xl">
              <DemoImage
                imageKey="peachIcedTea"
                label="Chilled peach iced tea"
                loading="eager"
                sizes="128px"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom-right floating badge */}
            <div
              className="animate-float-badge absolute bottom-2.5 right-1 sm:-right-3 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-label-sm font-semibold text-pure-white shadow-lg border border-dark-border"
              style={{ backgroundColor: 'rgba(30, 21, 18, 0.92)' }}
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
              <span>Delivery in {CONTACT.city}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
