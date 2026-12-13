import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { SITE_ASSETS } from '../../data/images';
import { SITE } from '../../data/site';
import { Button } from '../kit/Button';

export function Navbar() {
  return (
    <header className="bg-charcoal border-b border-dark-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-14 md:h-20 flex items-center justify-between gap-4 md:gap-6">
        <a
          href="#top"
          className="flex items-center gap-2 md:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-full pr-2"
        >
          <img
            src={SITE_ASSETS.logo.src}
            alt={SITE_ASSETS.logo.alt}
            width={SITE_ASSETS.logo.width}
            height={SITE_ASSETS.logo.height}
            className="w-9 h-9 md:w-12 md:h-12 rounded-full object-cover bg-pure-white border border-brand-orange md:border-2 shrink-0"
          />
          <div>
            <span className="block font-headline text-title-md md:text-headline-md text-pure-white leading-none uppercase">
              {CONTACT.shortName}
            </span>
            <span className="block font-label text-label-sm text-brand-orange tracking-normal md:tracking-widest uppercase">
              {CONTACT.city}
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {SITE.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-cream hover:text-brand-orange transition-colors duration-state-change focus-visible:outline-none focus-visible:text-brand-orange"
            >
              {link.label}
            </a>
          ))}
          <Button
            href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
            target="_blank"
            rel="noreferrer"
            variant="primary"
            size="md"
          >
            Order on WhatsApp
          </Button>
        </nav>

        <Button
          href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
          target="_blank"
          rel="noreferrer"
          variant="primary"
          size="sm"
          className="md:hidden"
        >
          Order Now
        </Button>
      </div>
    </header>
  );
}
