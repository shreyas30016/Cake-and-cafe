export const DEMO_WHATSAPP_GREETING =
  'Hello EditoLabs, we saw your website demo and we are interested in working with you for ';

export const CONTACT = {
  brandName: '7th Heaven Cafe, Kankavli',
  shortName: '7th Heaven',
  city: 'Kankavli',
  locationLabel: 'Kankavli, Sindhudurg',
  tagline: 'a slice of happiness',
  phoneDisplay: '+91 878 857 2235',
  phoneHref: 'tel:+918788572235',
  whatsappNumber: '918788572235',
  instagramHandle: '@7th_heaven_kankavli',
  instagramUrl: 'https://www.instagram.com/7th_heaven_kankavli/',
  kudalBranchHandle: '@7th_heaven_kudal',
  kudalBranchUrl: 'https://www.instagram.com/7th_heaven_kudal/',
  mapsQuery: '7th Heaven Cake Shop Kankavli',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=7th+Heaven+Cake+Shop+Kankavli',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=7th+Heaven+Cake+Shop+Kankavli',
  address: null as string | null,
  openingHours: null as string | null,
} as const;

export function buildWhatsAppUrl(message: string = DEMO_WHATSAPP_GREETING): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
