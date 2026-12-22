import { useState } from 'react';
import { Clock, ExternalLink, Instagram, Lock, MapPin, Navigation, Phone } from 'lucide-react';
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
      className="scroll-mt-14 md:scroll-mt-[72px] bg-cream text-charcoal py-14 md:py-24 border-t border-cream-border"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-6 md:gap-8">
        <SectionHeading
          tone="light"
          title="Find Us"
          subtitle="Visit our cafe in Kankavli or call us for home delivery."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Non-scroll-trapping Map Card */}
          <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-[440px] rounded-xl overflow-hidden border border-cream-border bg-warm-cream shadow-sm">
            {mapInteractive ? (
              <div className="relative w-full h-[260px] lg:h-[440px]">
                <iframe
                  title="Google Map showing 7th Heaven Cake Shop Kankavli"
                  src={mapEmbedUrl}
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 pointer-events-auto"
                />
                <button
                  type="button"
                  onClick={() => setMapInteractive(false)}
                  className="absolute top-3 right-3 min-h-[44px] inline-flex items-center gap-1.5 rounded-full bg-pure-white text-charcoal border border-cream-border px-4 py-2 font-label text-label-sm shadow-md interactive-press hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Lock map</span>
                </button>
              </div>
            ) : (
              <div className="relative w-full h-[260px] lg:h-[440px] select-none bg-[#EFE2D3]">
                <svg
                  viewBox="0 0 600 320"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <rect width="600" height="320" fill="#EFE2D3" />
                  {/* Subtle park & river contours */}
                  <path
                    d="M0 258 Q180 282 360 245 T600 262 L600 320 L0 320 Z"
                    fill="#D7E4EA"
                  />
                  <rect x="44" y="42" width="84" height="58" rx="10" fill="#E3D2BE" />
                  <rect x="206" y="114" width="112" height="52" rx="10" fill="#E2CFBA" />
                  <rect x="404" y="148" width="128" height="66" rx="10" fill="#E6D5C2" />

                  {/* Street corridors */}
                  <path d="M168 0 L198 320" stroke="#F5C384" strokeWidth="18" fill="none" />
                  <path d="M168 0 L198 320" stroke="#FFF9F2" strokeWidth="5" fill="none" />
                  <path d="M0 148 Q240 162 600 112" stroke="#FFF9F2" strokeWidth="10" fill="none" />
                  <path d="M84 0 L72 320" stroke="#FFF9F2" strokeWidth="6" fill="none" />
                  <path d="M370 0 L345 320" stroke="#FFF9F2" strokeWidth="7" fill="none" />
                  <path d="M0 70 L600 84" stroke="#E4D3C0" strokeWidth="3.5" fill="none" />
                  <path d="M210 212 L520 202" stroke="#E4D3C0" strokeWidth="3.5" fill="none" />

                  {/* Pin target */}
                  <circle cx="242" cy="144" r="22" fill="#FF5A00" fillOpacity="0.16" />
                  <circle cx="242" cy="144" r="10" fill="#FF5A00" />
                  <circle cx="242" cy="144" r="4" fill="#FFF9F2" />

                  {/* Map Labels */}
                  <rect x="130" y="204" width="56" height="22" rx="6" fill="#FFF9F2" stroke="#E6D2BC" />
                  <text
                    x="158"
                    y="219"
                    textAnchor="middle"
                    fill="#443733"
                    fontSize="11"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    NH 66
                  </text>
                  <text
                    x="418"
                    y="102"
                    fill="#443733"
                    fontSize="15"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Kankavli
                  </text>
                </svg>

                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-pure-white border border-cream-border px-3.5 py-1.5 text-charcoal shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
                  <span className="text-[14px] font-semibold">7th Heaven Cafe, Kankavli</span>
                </div>

                <div
                  style={{ backgroundColor: 'rgba(30, 21, 18, 0.12)' }}
                  className="absolute inset-0 flex items-center justify-center p-4"
                >
                  <button
                    type="button"
                    onClick={() => setMapInteractive(true)}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-pure-white text-charcoal border border-cream-border px-5 py-2.5 font-label text-label-sm shadow-lg interactive-press hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  >
                    <MapPin className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
                    <span>Tap to interact</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Info Column: Structured Location Card */}
          <div className="lg:col-span-5 rounded-xl bg-pure-white border border-cream-border p-5 sm:p-7 shadow-sm flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4 divide-y divide-cream-border">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-deep-brick shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-label text-label-sm text-deep-brick">
                    Location
                  </span>
                  <p className="text-[17px] font-semibold text-charcoal mt-0.5">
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
            </div>

            <div className="pt-4 border-t border-cream-border flex flex-wrap items-center justify-between gap-3">
              <span className="text-[15px] text-light-on-surface-variant">
                Also visit our new Kudal branch
              </span>
              <a
                href={CONTACT.kudalBranchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-label text-label-sm text-charcoal underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-deep-brick shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
              >
                <Instagram className="w-4 h-4 text-deep-brick shrink-0" aria-hidden="true" />
                <span>{CONTACT.kudalBranchHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
