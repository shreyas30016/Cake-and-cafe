import { Phone } from 'lucide-react';
import { CONTACT } from '../../data/contact';

export function OfferBanner() {
  return (
    <div
      role="region"
      aria-label="Cafe delivery notice"
      style={{ backgroundColor: '#160F0D' }}
      className="hidden md:flex border-b border-dark-border text-cream px-5 py-2 items-center justify-center text-center text-[13px] font-medium"
    >
      <span className="inline-flex items-center gap-3">
        <span>Fresh custom cakes &amp; home delivery in {CONTACT.city}</span>
        <span aria-hidden="true" className="h-3.5 w-px bg-dark-border" />
        <a
          href={CONTACT.phoneHref}
          className="inline-flex items-center gap-1.5 min-h-[44px] -my-2.5 px-2 font-semibold text-brand-orange hover:text-pure-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Call {CONTACT.phoneDisplay}</span>
        </a>
      </span>
    </div>
  );
}
