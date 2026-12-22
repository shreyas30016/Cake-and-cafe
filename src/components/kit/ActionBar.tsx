import { useEffect, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const syncVisibility = () => {
      // Keep sticky action bar off initial hero load (y < 120), persistently visible once browsing page
      setVisible(window.scrollY > 120);
    };

    syncVisibility();
    window.addEventListener('scroll', syncVisibility, { passive: true });
    return () => window.removeEventListener('scroll', syncVisibility);
  }, []);

  return (
    <>
      {/* Mobile Persistent Bottom Action Bar once scrolled past Hero (Call / WhatsApp / Map) */}
      <nav
        aria-label="Quick actions"
        aria-hidden={!visible}
        className={`md:hidden fixed bottom-0 inset-x-0 bg-pure-white border-t border-cream-border px-4 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom,0px))] grid grid-cols-3 gap-2 z-50 transition-transform duration-200 ease-out shadow-lg ${
          visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        }`}
      >
        <a
          href={CONTACT.phoneHref}
          tabIndex={visible ? 0 : -1}
          className="min-h-[44px] rounded-full bg-pure-white border border-charcoal text-charcoal px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli!')}
          target="_blank"
          rel="noreferrer"
          tabIndex={visible ? 0 : -1}
          className="min-h-[44px] rounded-full bg-brand-orange text-charcoal font-bold px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
        >
          <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#find-us"
          tabIndex={visible ? 0 : -1}
          className="min-h-[44px] rounded-full bg-pure-white border border-charcoal text-charcoal px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Map</span>
        </a>
      </nav>

      {/* Desktop Bottom-Right Floating WhatsApp Button (56px orange) */}
      <a
        href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli! I would like to place an order.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Order on WhatsApp"
        title="Order on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-brand-orange text-charcoal items-center justify-center shadow-xl border border-charcoal interactive-press hover:scale-105 hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </>
  );
}
