import { buildWhatsAppUrl } from '../../data/contact';
import { OFFERS } from '../../data/offers';
import { SITE } from '../../data/site';
import { Button, SectionHeading, WhatsAppIcon } from '../kit';

export function OffersAndCustomersSection() {
  return (
    <section
      id="offers"
      className="scroll-mt-14 md:scroll-mt-[72px] bg-warm-cream text-charcoal py-12 md:py-24 border-t border-cream-border"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 min-w-0">
        {OFFERS.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 border-b border-cream-border">
            {OFFERS.map((offer) => (
              <article
                key={offer.id}
                className="rounded-lg bg-pure-white border border-cream-border p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-title text-title-md text-charcoal">{offer.title}</h3>
                  <p className="text-body-sm text-charcoal mt-1">{offer.description}</p>
                </div>
                <Button
                  href={buildWhatsAppUrl(offer.whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  variant="whatsapp"
                  size="sm"
                  icon={<WhatsAppIcon className="w-4 h-4" />}
                  className="self-start min-h-[44px]"
                >
                  {offer.ctaLabel}
                </Button>
              </article>
            ))}
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <SectionHeading
            tone="light"
            title={SITE.orderHomeSection.heading}
            subtitle={SITE.orderHomeSection.description}
          />

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place a home delivery order.')}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
              icon={<WhatsAppIcon className="w-[18px] h-[18px]" />}
              className="w-full sm:w-auto min-h-[46px]"
            >
              {SITE.orderHomeSection.primaryCta}
            </Button>
            <Button
              href="#builder"
              variant="outline-dark"
              size="lg"
              className="w-full sm:w-auto min-h-[46px]"
            >
              {SITE.orderHomeSection.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
