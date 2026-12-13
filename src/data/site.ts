import { CONTACT } from './contact';

export const SITE = {
  announcementDesktop: `Fresh cakes, desserts and much more in Kankavli | Order on WhatsApp or Call ${CONTACT.phoneDisplay}`,
  announcementMobile: 'Fresh cakes, desserts and much more in Kankavli',
  navLinks: [
    { label: 'Menu', href: '#menu' },
    { label: 'Ambience', href: '#ambience' },
    { label: 'Our Cakes', href: '#builder' },
    { label: 'Find Us', href: '#find-us' },
  ],
  hero: {
    pill: 'Kankavli',
    headlineLine1: 'A SLICE OF',
    headlineLine2: 'HAPPINESS',
    scriptTagline: 'a slice of happiness',
    description: 'Fresh cakes, desserts and much more. Home delivery available.',
    primaryCta: 'Order on WhatsApp',
    secondaryCta: 'See Menu',
  },
  menuSection: {
    eyebrow: 'Menu',
    heading: 'Pick What You Crave',
    subheading: 'Tap any item to ask the price or order on WhatsApp.',
  },
  ambienceSection: {
    eyebrow: 'Ambience',
    heading: 'Inside 7th Heaven, Kankavli',
    scriptNote: 'warm brick walls & cozy evenings',
  },
  builderSection: {
    eyebrow: 'Bakery Counter',
    heading: 'Our Cakes',
    description: 'Pick a cake and message us on WhatsApp.',
  },
  footer: {
    credit: 'Website demo by Editolabs',
  },
} as const;
