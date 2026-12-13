export interface OfferItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
}

// Populated only when confirmed offers exist
export const OFFERS: OfferItem[] = [];
