import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { MENU_CATEGORIES, type MenuItem } from '../../data/menu';
import { Button, DemoImage, WhatsAppIcon } from '../kit';
import { useModalDialog } from '../kit/useModalDialog';

export interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function MenuItemModal({ item, onClose }: MenuItemModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { dialogRef, handleBackdropClick } = useModalDialog(Boolean(item), onClose);

  useEffect(() => {
    if (item) {
      closeBtnRef.current?.focus();
    }
  }, [item]);

  if (!item) return null;

  const categoryLabel =
    MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="menu-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="cafe-dialog"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full rounded-xl bg-charcoal-card border border-dark-border shadow-xl overflow-hidden flex flex-col max-h-[88svh] overflow-y-auto overscroll-contain"
      >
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
            className="absolute top-3 right-3 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-pure-white border border-dark-border flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="absolute top-3 left-3 rounded-full bg-brand-orange text-charcoal px-3 py-1 font-label text-label-sm">
            {categoryLabel}
          </span>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-4">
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

          <p className="text-[16px] leading-relaxed text-cream">{item.description}</p>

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
                `Hello EditoLabs, we saw your website demo (checked ${item.name}) and we are interested in working with you for `
              )}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="md"
              icon={<WhatsAppIcon className="w-4 h-4" />}
              className="w-full min-h-[44px] px-4 text-[14px]"
            >
              Ask on WhatsApp
            </Button>
            <Button
              href={CONTACT.phoneHref}
              variant="secondary"
              size="md"
              icon={<Phone className="w-4 h-4" />}
              className="w-full min-h-[44px] px-3 text-[13.5px]"
            >
              Call {CONTACT.phoneDisplay}
            </Button>
          </div>
        </div>
      </motion.div>
    </dialog>
  );
}
