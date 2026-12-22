import { Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { OFFERS } from '../../data/offers';
import { SITE } from '../../data/site';
import { Button, SectionHeading, WhatsAppIcon } from '../kit';

export function OffersAndCustomersSection() {
  return (
    <section
      id="offers"
      className="scroll-mt-14 md:scroll-mt-[72px] bg-warm-cream text-charcoal border-t border-cream-border py-10 md:py-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 min-w-0">
        {OFFERS.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OFFERS.map((offer) => (
              <article
                key={offer.id}
                className="rounded-lg bg-pure-white border border-cream-border p-5 flex flex-col justify-between gap-4 shadow-sm"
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

        <div
          className="rounded-xl bg-charcoal text-pure-white border border-dark-border p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{ boxShadow: 'var(--shadow-photo-frame)' }}
        >
          <div className="flex flex-col gap-2 min-w-0">
            <SectionHeading
              tone="dark"
              title={SITE.orderHomeSection.heading}
              subtitle={SITE.orderHomeSection.description}
            />
            <a
              href={CONTACT.phoneHref}
              className="self-start min-h-[44px] inline-flex items-center gap-2 font-label text-label-sm text-brand-orange hover:text-pure-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Direct line: {CONTACT.phoneDisplay}</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <Button
              href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place a home delivery order.')}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
              icon={<WhatsAppIcon className="w-[18px] h-[18px]" />}
              className="w-full sm:w-auto min-h-[48px]"
            >
              {SITE.orderHomeSection.primaryCta}
            </Button>
            <Button
              href="#builder"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto min-h-[48px]"
            >
              {SITE.orderHomeSection.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
