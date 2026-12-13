import { useState } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { CONTACT } from '../../data/contact';
import { Button, SectionHeading } from '../kit';

export function FindUsSection() {
  const [mapInteractive, setMapInteractive] = useState(false);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    CONTACT.mapsQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="find-us"
      className="scroll-mt-16 md:scroll-mt-20 bg-cream text-charcoal py-12 border-t border-cream-border"
    >
      <div className="max-w-7xl mx-auto px-5 flex flex-col gap-6 md:gap-8">
        <SectionHeading
          tone="light"
          title="Find Us"
          subtitle="Visit our cafe in Kankavli or call us for home delivery."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 240px Non-scroll-trapping Google Map with Tap-to-Interact Overlay */}
          <div className="lg:col-span-7 relative h-[240px] rounded-lg overflow-hidden border border-cream-border bg-warm-cream shadow-sm">
            <iframe
              title="Google Map showing 7th Heaven Cake Shop Kankavli"
              src={mapEmbedUrl}
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              className={`w-full h-[240px] border-0 ${
                mapInteractive ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            />

            {!mapInteractive && (
              <div
                style={{ backgroundColor: 'rgba(30, 21, 18, 0.25)' }}
                className="absolute inset-0 flex items-center justify-center p-4"
              >
                <button
                  type="button"
                  onClick={() => setMapInteractive(true)}
                  className="min-h-[44px] rounded-lg bg-pure-white text-charcoal border border-cream-border px-4 py-2 font-label text-label-sm shadow-sm interactive-press hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  Tap to open map
                </button>
              </div>
            )}
          </div>

          {/* Right Info Column: Null address/hours blocks hidden automatically */}
          <div className="lg:col-span-5 flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-cream-border pt-5 lg:pt-0 lg:pl-8">
            <div className="flex flex-col gap-4 divide-y divide-cream-border">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-deep-brick shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-label text-label-sm text-deep-brick">
                    Location
                  </span>
                  <p className="text-[16px] font-medium text-charcoal mt-0.5">
                    {CONTACT.address ?? CONTACT.locationLabel}
                  </p>
                </div>
              </div>

              {CONTACT.openingHours && (
                <div className="pt-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-deep-brick shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-label text-label-sm text-deep-brick">
                      Opening Hours
                    </span>
                    <p className="text-[16px] text-charcoal mt-0.5">{CONTACT.openingHours}</p>
                  </div>
                </div>
              )}

              <div className="pt-4 flex flex-col gap-2.5">
                <Button
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="dark"
                  size="md"
                  icon={<ExternalLink className="w-4 h-4" />}
                  className="w-full min-h-[44px]"
                >
                  Open in Google Maps
                </Button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Button
                    href={CONTACT.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="outline-dark"
                    size="md"
                    icon={<Navigation className="w-4 h-4" />}
                    className="w-full min-h-[44px]"
                  >
                    Get directions
                  </Button>
                  <Button
                    href={CONTACT.phoneHref}
                    variant="primary"
                    size="md"
                    icon={<Phone className="w-4 h-4" />}
                    className="w-full min-h-[44px]"
                  >
                    Call {CONTACT.phoneDisplay}
                  </Button>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[16px] text-charcoal">
                  Also visit our new Kudal branch
                </span>
                <a
                  href={CONTACT.kudalBranchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] font-label text-label-sm text-charcoal underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-deep-brick shrink-0"
                >
                  <Instagram className="w-4 h-4 text-deep-brick" aria-hidden="true" />
                  <span>{CONTACT.kudalBranchHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
