import { CONTACT } from './contact';

export const SITE = {
  announcementDesktop: `Fresh cakes, desserts and much more in Kankavli | Order on WhatsApp or Call ${CONTACT.phoneDisplay}`,
  navLinks: [
    { label: 'Menu', href: '#menu' },
    { label: 'Cakes', href: '#builder' },
    { label: 'Ambience', href: '#ambience' },
    { label: 'Find Us', href: '#find-us' },
  ],
  hero: {
    headline: 'A slice of happiness',
    description: 'Fresh cakes, desserts and much more. Home delivery available.',
    primaryCta: 'Order on WhatsApp',
    secondaryCta: 'See menu',
  },
  menuSection: {
    heading: 'Menu',
    subheading: 'Tap any item to ask the price or order on WhatsApp.',
  },
  ambienceSection: {
    heading: 'Inside 7th Heaven',
  },
  builderSection: {
    heading: 'Our Cakes',
    description: 'Pick a cake and message us on WhatsApp.',
  },
  orderHomeSection: {
    heading: 'Order from home',
    description: 'Home delivery available in Kankavli. Message us to order.',
    primaryCta: 'Order on WhatsApp',
    secondaryCta: 'Book a custom cake',
  },
  footer: {
    credit: 'Website demo by Editolabs',
  },
} as const;
