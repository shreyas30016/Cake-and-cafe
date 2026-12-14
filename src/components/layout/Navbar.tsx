import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { SITE_ASSETS } from '../../data/images';
import { SITE } from '../../data/site';
import { Button, WhatsAppIcon } from '../kit';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-charcoal border-b border-dark-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-5 md:px-6 h-[56px] md:h-[72px] flex items-center justify-between gap-3">
        {/* Left: Real Logo + Name */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-lg"
        >
          <img
            src={SITE_ASSETS.logo.src}
            alt={SITE_ASSETS.logo.alt}
            width={SITE_ASSETS.logo.width}
            height={SITE_ASSETS.logo.height}
            loading="eager"
            className="w-9 h-9 md:w-11 md:h-11 rounded-full object-cover bg-pure-white border border-brand-orange shrink-0"
          />
          <div>
            <span className="block font-headline text-title-md md:text-headline-md text-pure-white leading-none">
              {CONTACT.shortName}
            </span>
            <span className="block font-label text-label-sm text-brand-orange font-semibold leading-tight">
              {CONTACT.city}
            </span>
          </div>
        </a>

        {/* Desktop Links + Single Orange WhatsApp Pill Button */}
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
            variant="whatsapp"
            size="md"
            icon={<WhatsAppIcon className="w-4 h-4" />}
            className="rounded-full px-5"
          >
            Order on WhatsApp
          </Button>
        </nav>

        {/* Mobile Right: Orange Pill CTA + Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-brand-orange text-charcoal font-bold text-[14px] px-3.5 min-h-[38px] interactive-press"
          >
            Order Now
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-lg border border-dark-border bg-charcoal-card text-pure-white flex items-center justify-center interactive-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-dark-border bg-charcoal px-5 py-3 flex flex-col divide-y divide-dark-border"
        >
          {SITE.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 font-label text-body-md text-cream hover:text-brand-orange min-h-[44px] flex items-center"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
