export const CONTACT = {
  brandName: '7th Heaven Cafe, Kankavli',
  shortName: '7th Heaven',
  city: 'Kankavli',
  tagline: 'a slice of happiness',
  phoneDisplay: '9322941144',
  phoneHref: 'tel:+919322941144',
  whatsappNumber: '919322941144',
  instagramHandle: '@7th_heaven_kankavli',
  instagramUrl: 'https://www.instagram.com/7th_heaven_kankavli/',
  kudalBranchHandle: '@7th_heaven_kudal',
  kudalBranchUrl: 'https://www.instagram.com/7th_heaven_kudal/',
  mapsQuery: '7th Heaven Cake Shop Kankavli',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=7th+Heaven+Cake+Shop+Kankavli',
  address: 'TODO: Add exact shop address & landmark in Kankavli, Sindhudurg',
  openingHours: 'TODO: Add daily opening & closing hours (e.g., 10:00 AM to 10:30 PM)',
  openingHoursShort: 'Hours: TODO',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
