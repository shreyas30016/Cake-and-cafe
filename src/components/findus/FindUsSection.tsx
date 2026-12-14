import { useState } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { Button, SectionHeading, WhatsAppIcon } from '../kit';

export function FindUsSection() {
  const [mapInteractive, setMapInteractive] = useState(false);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    CONTACT.mapsQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="find-us"
      className="scroll-mt-14 md:scroll-mt-[72px] bg-cream text-charcoal py-12 md:py-24 border-t border-cream-border"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 md:gap-8">
        <SectionHeading
          tone="light"
          title="Find Us"
          subtitle="Visit our cafe in Kankavli or call us for home delivery."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Non-scroll-trapping Map Card (240px mobile, 420px desktop) with Tap-to-Interact */}
          <div className="lg:col-span-7 relative h-[240px] lg:h-[420px] rounded-lg overflow-hidden border border-cream-border bg-warm-cream shadow-sm">
            {mapInteractive ? (
              <iframe
                title="Google Map showing 7th Heaven Cake Shop Kankavli"
                src={mapEmbedUrl}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[240px] lg:h-[420px] border-0 pointer-events-auto"
              />
            ) : (
              <div className="relative w-full h-[240px] lg:h-[420px] select-none bg-[#F3E6D8]">
                <svg
                  viewBox="0 0 600 240"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <rect width="600" height="240" fill="#EFE2D3" />
                  <path
                    d="M0 198 Q180 218 360 185 T600 202 L600 240 L0 240 Z"
                    fill="#DCE7EC"
                  />
                  <path d="M168 0 L198 240" stroke="#F6C88F" strokeWidth="14" fill="none" />
                  <path d="M168 0 L198 240" stroke="#FFF9F2" strokeWidth="4" fill="none" />
                  <path d="M0 112 Q240 124 600 84" stroke="#FFF9F2" strokeWidth="8" fill="none" />
                  <path d="M84 0 L72 240" stroke="#FFF9F2" strokeWidth="6" fill="none" />
                  <path d="M370 0 L345 240" stroke="#FFF9F2" strokeWidth="6" fill="none" />
                  <path d="M0 54 L600 66" stroke="#E4D3C0" strokeWidth="3" fill="none" />
                  <path d="M210 156 L510 148" stroke="#E4D3C0" strokeWidth="3" fill="none" />
                  <rect x="206" y="88" width="94" height="36" rx="6" fill="#E3D1BE" />
                  <circle cx="222" cy="108" r="7" fill="#FF5A00" />
                  <circle cx="222" cy="108" r="14" fill="#FF5A00" fillOpacity="0.22" />
                  <text
                    x="148"
                    y="150"
                    fill="#6E5A4F"
                    fontSize="12"
                    fontFamily="sans-serif"
                    fontWeight="600"
                  >
                    NH 66
                  </text>
                  <text
                    x="420"
                    y="72"
                    fill="#6E5A4F"
                    fontSize="14"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Kankavli
                  </text>
                </svg>

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-pure-white border border-cream-border px-3 py-1 text-charcoal shadow-xs">
                  <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
                  <span className="text-[14px] font-semibold">7th Heaven Cafe, Kankavli</span>
                </div>

                <div
                  style={{ backgroundColor: 'rgba(30, 21, 18, 0.14)' }}
                  className="absolute inset-0 flex items-center justify-center p-4"
                >
                  <button
                    type="button"
                    onClick={() => setMapInteractive(true)}
                    className="min-h-[44px] rounded-lg bg-pure-white text-charcoal border border-cream-border px-4 py-2 font-label text-label-sm shadow-sm interactive-press hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  >
                    Tap to interact
                  </button>
                </div>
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
                  href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
                  target="_blank"
                  rel="noreferrer"
                  variant="whatsapp"
                  size="md"
                  icon={<WhatsAppIcon className="w-4 h-4" />}
                  className="w-full min-h-[44px]"
                >
                  Order on WhatsApp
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
                    variant="dark"
                    size="md"
                    icon={<Phone className="w-4 h-4" />}
                    className="w-full min-h-[44px]"
                  >
                    Call {CONTACT.phoneDisplay}
                  </Button>
                </div>

                <Button
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline-dark"
                  size="md"
                  icon={<ExternalLink className="w-4 h-4" />}
                  className="w-full min-h-[44px]"
                >
                  Open in Google Maps
                </Button>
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
