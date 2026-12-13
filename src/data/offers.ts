import type { DemoImageKey } from './images';

export interface OfferItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  isTodo?: boolean;
}

export interface CustomerMoment {
  id: string;
  title: string;
  caption: string;
  image: DemoImageKey;
}

export const OFFERS: OfferItem[] = [
  {
    id: 'home-delivery',
    badge: 'Home Delivery',
    title: 'Fresh Cakes & Cafe Delivery in Kankavli',
    description:
      'Order fresh cakes, desserts, burgers, and shakes to your doorstep. DM or WhatsApp to place your order.',
    ctaLabel: 'Order on WhatsApp',
    whatsappMessage: 'Hi 7th Heaven Cafe, Kankavli! I would like to place a home delivery order.',
  },
  {
    id: 'custom-cakes',
    badge: 'Custom Orders',
    title: 'Custom Theme & Celebration Cakes',
    description:
      'Birthday, anniversary, and custom-themed cakes made to order. Tell us your flavour and theme.',
    ctaLabel: 'Book Custom Cake',
    whatsappMessage: 'Hi 7th Heaven Cafe, Kankavli! I want to enquire about a custom theme cake.',
  },
  {
    id: 'seasonal-combo-todo',
    badge: 'Seasonal Specials',
    title: 'Cafe Combos & Festival Specials',
    description:
      'Owner TODO: Replace with active cafe combos or seasonal cake discounts. Guests can ask on WhatsApp for today’s specials.',
    ctaLabel: 'Ask Today’s Specials',
    whatsappMessage: 'Hi 7th Heaven Cafe, Kankavli! What are today’s specials or offers?',
    isTodo: true,
  },
];

export const CUSTOMER_MOMENTS: CustomerMoment[] = [
  {
    id: 'moment-brick-wall',
    title: 'Brick Wall Seating',
    caption: 'Orange and white chairs under hanging Edison bulbs.',
    image: 'ambienceBrickWall',
  },
  {
    id: 'moment-pastry-counter',
    title: 'Fresh Pastry Counter',
    caption: 'Chilled pastries, cake slices, and celebration cakes ready daily.',
    image: 'ambiencePastryCounter',
  },
  {
    id: 'moment-custom-cake',
    title: 'Custom Theme Cakes',
    caption: 'Custom celebration cakes crafted to order in Kankavli.',
    image: 'customVehicleCake',
  },
  {
    id: 'moment-edison-glow',
    title: 'Evening Cafe Glow',
    caption: 'Warm Edison bulbs, green ivy, and cozy booth tables.',
    image: 'ambienceEdisonBulbs',
  },
];
