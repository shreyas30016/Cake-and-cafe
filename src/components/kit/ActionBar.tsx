import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ActionBar() {
  const [visible, setVisible] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastYRef.current;

      if (currentY < 80) {
        setVisible(false);
      } else if (delta < -6) {
        setVisible(true);
      } else if (delta > 6) {
        setVisible(false);
      }

      lastYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Quick actions"
      aria-hidden={!visible}
      className={`md:hidden fixed bottom-0 inset-x-0 bg-pure-white border-t border-cream-border px-5 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom,0px))] grid grid-cols-3 gap-2 z-50 transition-transform duration-200 ease-out ${
        visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <a
        href={CONTACT.phoneHref}
        tabIndex={visible ? 0 : -1}
        className="min-h-[44px] rounded-lg bg-pure-white border border-charcoal text-charcoal px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={buildWhatsAppUrl('Hi 7th Heaven Cafe, Kankavli!')}
        target="_blank"
        rel="noreferrer"
        tabIndex={visible ? 0 : -1}
        className="min-h-[44px] rounded-lg bg-whatsapp-green text-charcoal font-bold px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press hover:bg-whatsapp-green-hover"
      >
        <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
        <span>WhatsApp</span>
      </a>
      <a
        href="#find-us"
        tabIndex={visible ? 0 : -1}
        className="min-h-[44px] rounded-lg bg-pure-white border border-charcoal text-charcoal px-2 flex items-center justify-center gap-1.5 font-label text-label-sm interactive-press"
      >
        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Map</span>
      </a>
    </nav>
  );
}
