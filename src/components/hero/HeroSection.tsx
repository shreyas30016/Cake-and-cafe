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
    <section id="hero" className="bg-charcoal overflow-hidden">
      {/* MOBILE HERO (< 768px): Stacked Photo Top + Charcoal Panel Bottom */}
      <div className="md:hidden flex flex-col bg-charcoal">
        <div className="relative w-full h-[42vh] min-h-[260px] max-h-[380px] rounded-b-[24px] overflow-hidden bg-charcoal-card">
          <DemoImage
            imageKey="heroCake"
            label="Signature 3-tier celebration cake"
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="px-6 py-6 bg-charcoal flex flex-col items-start text-left">
          <AnimatedHeadlineWords
            words={HEADLINE_WORDS}
            className="font-headline font-extrabold text-[38px] sm:text-[42px] leading-[1.1] tracking-normal text-pure-white"
          />

          <p className="mt-2 text-[16px] leading-snug text-cream line-clamp-2">
            {SITE.hero.description}
          </p>

          <div className="mt-4 flex flex-col gap-3 w-full">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
              icon={<WhatsAppIcon className="w-[18px] h-[18px]" />}
              className="w-full h-[52px] min-h-[52px] text-[16px] px-5 py-0"
            >
              {SITE.hero.primaryCta}
            </Button>
            <Button
              href="#menu"
              variant="secondary"
              size="lg"
              className="w-full h-[52px] min-h-[52px] text-[16px] px-5 py-0"
            >
              {SITE.hero.secondaryCta}
            </Button>
          </div>

          <p
            className="mt-3.5 text-[15px] leading-snug"
            style={{ color: 'rgba(255, 244, 232, 0.8)' }}
          >
            <a
              href={CONTACT.phoneHref}
              className="font-semibold text-cream underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-brand-orange"
            >
              Call {CONTACT.phoneDisplay}
            </a>{' '}
            · Home delivery in {CONTACT.city}
          </p>
        </div>
      </div>

      {/* DESKTOP HERO (>= 768px): Split 50/50 One-Screen Layout */}
      <div className="hidden md:grid grid-cols-2 h-[calc(100vh-72px)] min-h-[560px] max-h-[760px] bg-charcoal">
        {/* LEFT 50%: Solid Charcoal Panel aligned to 1200px Container, subtle brick texture */}
        <div className="relative flex items-center justify-end overflow-hidden bg-charcoal">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06]">
            <DemoImage
              imageKey="ambienceBrickWall"
              altOverride=""
              loading="lazy"
              sizes="50vw"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 w-full max-w-[600px] pl-6 pr-10 lg:pr-14 py-8 flex flex-col items-start text-left">
            <AnimatedHeadlineWords
              words={HEADLINE_WORDS}
              className="font-headline font-extrabold text-[64px] lg:text-[74px] xl:text-[80px] leading-[1.03] tracking-normal text-pure-white"
            />

            <p className="mt-4 text-[20px] leading-relaxed text-cream max-w-[480px]">
              {SITE.hero.description}
            </p>

            <div className="mt-7 flex items-center gap-4">
              <Button
                href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="lg"
                icon={<WhatsAppIcon className="w-[18px] h-[18px]" />}
                className="h-[56px] min-h-[56px] px-7 text-[16px]"
              >
                {SITE.hero.primaryCta}
              </Button>
              <Button
                href="#menu"
                variant="secondary"
                size="lg"
                className="h-[56px] min-h-[56px] px-7 text-[16px]"
              >
                {SITE.hero.secondaryCta}
              </Button>
            </div>

            <p
              className="mt-5 text-[16px] leading-snug"
              style={{ color: 'rgba(255, 244, 232, 0.8)' }}
            >
              <a
                href={CONTACT.phoneHref}
                className="font-semibold text-cream underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-brand-orange"
              >
                Call {CONTACT.phoneDisplay}
              </a>{' '}
              · Home delivery in {CONTACT.city}
            </p>
          </div>
        </div>

        {/* RIGHT 50%: One Large Bright Cake Photo Full Height, Caption at Bottom-Left */}
        <div className="relative h-full w-full overflow-hidden bg-charcoal-card">
          <DemoImage
            imageKey="heroCake"
            label="Signature 3-tier celebration cake"
            loading="eager"
            fetchPriority="high"
            sizes="50vw"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute bottom-6 left-6 rounded-lg px-4 py-2.5 text-[15px] font-medium text-cream border border-dark-border shadow-md"
            style={{ backgroundColor: 'rgba(30, 21, 18, 0.85)' }}
          >
            Fresh cakes made to order
          </div>
        </div>
      </div>
    </section>
  );
}
