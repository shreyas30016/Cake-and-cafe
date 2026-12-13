import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';

export function ActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 bg-pure-white border-t border-cream-border px-5 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom,0px))] grid grid-cols-3 gap-2 z-50"
    >
      <a
        href={CONTACT.phoneHref}
        className="min-h-[44px] rounded-lg bg-pure-white border border-charcoal text-charcoal px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli!')}
        target="_blank"
        rel="noreferrer"
        className="min-h-[44px] rounded-lg bg-brand-orange text-charcoal px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href="#find-us"
        className="min-h-[44px] rounded-lg bg-pure-white border border-charcoal text-charcoal px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press"
      >
        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Map</span>
      </a>
    </nav>
  );
}
