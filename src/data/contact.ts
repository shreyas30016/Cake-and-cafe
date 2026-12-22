export const CONTACT = {
  brandName: '7th Heaven Cafe, Kankavli',
  shortName: '7th Heaven',
  city: 'Kankavli',
  locationLabel: 'Kankavli, Sindhudurg',
  tagline: 'a slice of happiness',
  phoneDisplay: '9322941144',
  phoneHref: 'tel:+919322941144',
  // Route pre-filled demo WhatsApp inquiries to EditoLabs (+91 87885 72235) during client demos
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

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
