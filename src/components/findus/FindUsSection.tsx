import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { Button, SectionHeading } from '../kit';

export function FindUsSection() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    CONTACT.mapsQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="find-us"
      className="scroll-mt-16 md:scroll-mt-24 bg-cream text-charcoal py-12 md:py-20 border-t border-cream-border"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-8">
        <SectionHeading
          pill="Visit Us in Kankavli"
          tone="light"
          title="Find 7th Heaven Cafe"
          subtitle="Drop in for warm brick-wall evenings, fresh celebration cakes, burgers, and thick shakes, or call us for home delivery."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
          {/* Google Maps Embed */}
          <div className="lg:col-span-7 rounded-md overflow-hidden border border-charcoal/15 bg-pure-white shadow-sm min-h-[290px] sm:min-h-[380px]">
            <iframe
              title="Google Map showing 7th Heaven Cake Shop Kankavli"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[290px] sm:min-h-[380px] border-0"
            />
          </div>

          {/* Open Architectural Details Column directly on Cream (no nested dark boxes) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-charcoal/15 pt-6 lg:pt-0 lg:pl-gutter-xl">
            <div className="divide-y divide-charcoal/15">
              {/* Address */}
              <div className="pb-5 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-deep-brick shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block font-label text-label-sm uppercase tracking-wider text-deep-brick">
                    Kankavli Flagship Address
                  </span>
                  <p className="text-body-sm text-charcoal mt-1">{CONTACT.address}</p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="py-5 flex items-start gap-3">
                <Clock className="w-5 h-5 text-deep-brick shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block font-label text-label-sm uppercase tracking-wider text-deep-brick">
                    Opening Hours
                  </span>
                  <p className="text-body-sm text-charcoal mt-1">{CONTACT.openingHours}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="py-5 flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button
                    href={CONTACT.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="dark"
                    size="md"
                    icon={<Navigation className="w-4 h-4" />}
                  >
                    Directions
                  </Button>
                  <Button
                    href={CONTACT.phoneHref}
                    variant="outline-dark"
                    size="md"
                    icon={<Phone className="w-4 h-4" />}
                  >
                    Call {CONTACT.phoneDisplay}
                  </Button>
                </div>

                <Button
                  href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  size="md"
                  icon={<MessageCircle className="w-4 h-4" />}
                  className="w-full"
                >
                  Order on WhatsApp
                </Button>
              </div>

              {/* New Kudal Branch Link */}
              <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block font-label text-label-sm uppercase tracking-wider text-deep-brick">
                    New Branch Open
                  </span>
                  <p className="text-body-sm text-charcoal mt-0.5">
                    Also visit our new Kudal branch!
                  </p>
                </div>
                <a
                  href={CONTACT.kudalBranchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-sm text-charcoal underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-deep-brick transition-colors duration-state-change shrink-0"
                >
                  <Instagram className="w-4 h-4 text-deep-brick" aria-hidden="true" />
                  <span>{CONTACT.kudalBranchHandle}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
