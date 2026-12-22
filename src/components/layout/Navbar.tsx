import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { SITE_ASSETS } from '../../data/images';
import { SITE } from '../../data/site';
import { Button, WhatsAppIcon } from '../kit';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{ backgroundColor: 'rgba(30, 21, 18, 0.94)' }}
      className="sticky top-0 z-40 border-b border-dark-border backdrop-blur-md"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-5 md:px-6 h-[56px] md:h-[72px] flex items-center justify-between gap-3">
        {/* Left: Brand Wordmark + Real Logo */}
        <a
          href="#top"
          className="min-h-[44px] py-0.5 pr-1 flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-lg group"
        >
          <img
            src={SITE_ASSETS.logo.src}
            alt={SITE_ASSETS.logo.alt}
            width={SITE_ASSETS.logo.width}
            height={SITE_ASSETS.logo.height}
            loading="eager"
            className="w-9 h-9 md:w-11 md:h-11 rounded-full object-cover bg-pure-white border border-brand-orange shrink-0 transition-transform duration-state-change group-hover:scale-105"
          />
          <div>
            <span className="block font-headline text-[22px] md:text-[28px] font-extrabold tracking-wide text-pure-white leading-none">
              {CONTACT.shortName}
            </span>
            <span className="block font-label text-[13px] text-brand-orange font-semibold leading-tight mt-0.5">
              {CONTACT.city}
            </span>
          </div>
        </a>

        {/* Desktop Links + Primary WhatsApp Action */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {SITE.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative min-h-[44px] px-2 inline-flex items-center font-label text-label-lg text-cream hover:text-pure-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 bottom-2 h-0.5 bg-brand-orange origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
          <Button
            href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
            target="_blank"
            rel="noreferrer"
            variant="whatsapp"
            size="md"
            icon={<WhatsAppIcon className="w-4 h-4" />}
            className="min-h-[44px] px-5 shadow-sm"
          >
            Order on WhatsApp
          </Button>
        </nav>

        {/* Mobile Compact Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-dark-border bg-charcoal-card text-pure-white flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden border-t border-dark-border bg-charcoal px-5 py-4 flex flex-col gap-3 shadow-2xl"
          >
            <div className="flex flex-col divide-y divide-dark-border">
              {SITE.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 font-label text-body-md text-cream hover:text-brand-orange min-h-[44px] flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-brand-orange text-sm">→</span>
                </a>
              ))}
            </div>

            <div className="pt-2 grid grid-cols-2 gap-2.5">
              <Button
                href={CONTACT.phoneHref}
                variant="secondary"
                size="md"
                icon={<Phone className="w-4 h-4" />}
                className="min-h-[44px] px-3 text-[14px]"
              >
                Call Now
              </Button>
              <Button
                href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="md"
                icon={<WhatsAppIcon className="w-4 h-4" />}
                className="min-h-[44px] px-3 text-[14px]"
              >
                WhatsApp
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
