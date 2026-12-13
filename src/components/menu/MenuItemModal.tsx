import { useEffect, useRef } from 'react';
import { Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { MENU_CATEGORIES, type MenuItem } from '../../data/menu';
import { Button, DemoImage, WhatsAppIcon } from '../kit';

export interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function MenuItemModal({ item, onClose }: MenuItemModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const categoryLabel =
    MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{ backgroundColor: 'rgba(30, 21, 18, 0.85)' }}
      className="fixed inset-0 z-[60] backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg rounded-xl bg-charcoal-card border border-dark-border shadow-xl overflow-hidden flex flex-col max-h-[88svh] overflow-y-auto">
        <div className="relative h-60 sm:h-72 bg-charcoal border-b border-dark-border overflow-hidden">
          <DemoImage
            imageKey={item.image}
            label={item.name}
            loading="eager"
            sizes="(max-width: 639px) 92vw, 512px"
            className="w-full h-full object-cover"
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            style={{ backgroundColor: 'rgba(30, 21, 18, 0.9)' }}
            className="absolute top-3 right-3 w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg text-pure-white border border-dark-border flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="absolute top-3 left-3 rounded-lg bg-brand-orange text-charcoal px-3 py-1 font-label text-label-sm">
            {categoryLabel}
          </span>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <h3 id="menu-modal-title" className="font-headline text-headline-md text-pure-white">
              {item.name}
            </h3>
            <span
              className={`inline-flex items-center justify-center w-6 h-6 rounded-sm border bg-pure-white shrink-0 mt-1 ${
                item.diet === 'veg' ? 'border-veg-green' : 'border-nonveg-red'
              }`}
              aria-label={item.diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian'}
            >
              <span
                className={`w-3 h-3 rounded-full ${
                  item.diet === 'veg' ? 'bg-veg-green' : 'bg-nonveg-red'
                }`}
              />
            </span>
          </div>

          <p className="text-[16px] text-cream">{item.description}</p>

          <div className="rounded-lg bg-charcoal border border-dark-border px-4 py-3 flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-cream">
              Freshly prepared in Kankavli
            </span>
            <span className="font-label text-label-sm text-brand-orange">
              {item.price === null ? 'Ask on WhatsApp' : item.price}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <Button
              href={buildWhatsAppUrl(
                `Hi 7th Heaven Cafe, Kankavli! Could you share the price and availability for ${item.name}?`
              )}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="md"
              icon={<WhatsAppIcon className="w-4 h-4" />}
              className="w-full min-h-[44px]"
            >
              Ask on WhatsApp
            </Button>
            <Button
              href={CONTACT.phoneHref}
              variant="secondary"
              size="md"
              icon={<Phone className="w-4 h-4" />}
              className="w-full min-h-[44px]"
            >
              Call {CONTACT.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
