import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { SITE } from '../../data/site';
import { Button, DemoImage } from '../kit';

const HERO_PHOTOS = [
  { key: 'heroCake' as const, label: 'Celebration Cake' },
  { key: 'burgerFries' as const, label: 'Burger & Fries' },
  { key: 'peachIcedTea' as const, label: 'Peach Iced Tea' },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-charcoal px-5 py-5 md:py-16"
    >
      {/* Full-width Cafe Brick-Wall Backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <DemoImage
          imageKey="ambienceBrickWall"
          label="7th Heaven Cafe, Kankavli"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="w-full h-full object-cover"
        />
      </div>

      {/* High-contrast Dark Scrim: rgba(30,21,18,0.85) on text side to 0.45 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(30,21,18,0.85) 0%, rgba(30,21,18,0.72) 55%, rgba(30,21,18,0.45) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(30,21,18,0.85) 0%, rgba(30,21,18,0.68) 52%, rgba(30,21,18,0.45) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-4 md:gap-10">
        {/* Left-aligned Text Column */}
        <div className="md:col-span-7 flex flex-col items-start text-left gap-3 md:gap-5">
          <h1 className="font-headline font-extrabold text-[40px] sm:text-[44px] md:text-[68px] leading-[1.05] tracking-normal text-pure-white">
            {SITE.hero.headline}
          </h1>

          <p className="text-[16px] md:text-[18px] leading-snug text-cream max-w-lg">
            {SITE.hero.description}
          </p>

          {/* Stacked Full-Width Buttons on Mobile / Inline Row on Desktop */}
          <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto pt-0.5">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              variant="primary"
              size="lg"
              icon={<MessageCircle className="w-4 h-4" />}
              className="w-full sm:w-auto min-h-[46px]"
            >
              {SITE.hero.primaryCta}
            </Button>
            <Button
              href="#menu"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto min-h-[46px]"
            >
              {SITE.hero.secondaryCta}
            </Button>
          </div>

          {/* Plain 2-Line Trust Info (no pill, no placeholder hours) */}
          <div className="flex flex-col items-start text-[15px] sm:text-[16px] leading-snug text-cream">
            <a
              href={CONTACT.phoneHref}
              className="font-semibold text-pure-white underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-brand-orange"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <span className="text-cream/90">Home delivery in {CONTACT.city}</span>
          </div>
        </div>

        {/* Clean 3 Equal Small Rounded Photos Row (no overlap, no tilt) */}
        <div className="md:col-span-5 grid grid-cols-3 gap-2.5 md:gap-3 w-full pt-1 md:pt-0">
          {HERO_PHOTOS.map((photo) => (
            <div
              key={photo.key}
              className="relative h-20 sm:h-28 md:h-40 rounded-lg overflow-hidden border border-pure-white/40 bg-charcoal-card"
            >
              <DemoImage
                imageKey={photo.key}
                label={photo.label}
                loading="eager"
                sizes="(max-width: 767px) 30vw, 15vw"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
