import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { SITE } from '../../data/site';
import { Button, DemoImage, WhatsAppIcon } from '../kit';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-charcoal min-h-[calc(100svh-60px)] md:min-h-[calc(100svh-104px)] flex items-center px-5 py-4 md:py-16"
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

      {/* Directional Dark Scrim: Keeps Edison lights/brick rich on edges & crisp contrast behind copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(30,21,18,0.84) 0%, rgba(30,21,18,0.74) 48%, rgba(30,21,18,0.38) 100%)',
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

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-10">
        {/* Left-aligned Copy & Actions */}
        <div className="md:col-span-6 lg:col-span-7 flex flex-col items-start text-left gap-2.5 sm:gap-4 md:gap-5">
          <h1 className="font-headline font-extrabold text-[42px] sm:text-[48px] md:text-[72px] leading-[1.03] tracking-normal text-pure-white drop-shadow-sm">
            A slice of <span className="text-brand-orange">happiness</span>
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

          {/* Plain 2-Line Trust Info (no pill, no placeholder hours) */}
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

        {/* Desktop-inspired Focal Visual Hook Showcase on Mobile & Desktop */}
        <div className="md:col-span-6 lg:col-span-5 grid grid-cols-12 gap-2.5 sm:gap-3.5 w-full h-[184px] sm:h-[250px] md:h-[400px]">
          <div
            className="col-span-7 relative h-full rounded-xl overflow-hidden border-2 border-cream bg-charcoal-card"
            style={{ boxShadow: 'var(--shadow-photo-frame)' }}
          >
            <DemoImage
              imageKey="heroCake"
              label="Signature 3-tier celebration cake"
              loading="eager"
              sizes="(max-width: 767px) 58vw, 28vw"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="col-span-5 grid grid-rows-2 gap-2.5 sm:gap-3.5 h-full">
            <div
              className="relative rounded-xl overflow-hidden border border-cream bg-charcoal-card"
              style={{ boxShadow: 'var(--shadow-photo-frame)' }}
            >
              <DemoImage
                imageKey="burgerFries"
                label="Crispy burger and golden fries"
                loading="eager"
                sizes="(max-width: 767px) 40vw, 18vw"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="relative rounded-xl overflow-hidden border border-cream bg-charcoal-card"
              style={{ boxShadow: 'var(--shadow-photo-frame)' }}
            >
              <DemoImage
                imageKey="peachIcedTea"
                label="Chilled peach iced tea"
                loading="eager"
                sizes="(max-width: 767px) 40vw, 18vw"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
