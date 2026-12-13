import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../../data/contact';
import { MENU_CATEGORIES, type MenuItem } from '../../data/menu';
import { Button, DemoImage, PillLabel } from '../kit';

export interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function MenuItemModal({ item, onClose }: MenuItemModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const categoryLabel = item
    ? MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category
    : '';

  const iconKind =
    item?.category === 'coffee' || item?.category === 'shakes'
      ? 'drink'
      : item?.category === 'burgers'
        ? 'food'
        : 'cake';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="menu-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.2, ease: [0.23, 1, 0.32, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-charcoal/85 backdrop-blur-sm flex items-center justify-center p-gutter-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-modal-title"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-lg bg-charcoal-card border border-dark-border shadow-photo-frame overflow-hidden flex flex-col"
          >
            <div className="relative h-64 sm:h-72 bg-charcoal border-b border-dark-border overflow-hidden">
              <DemoImage
                imageKey={item.image}
                label={item.name}
                iconKind={iconKind}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-charcoal-card to-transparent"
              />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close item details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-charcoal/90 text-pure-white border border-dark-border flex items-center justify-center interactive-press hover:border-brand-orange hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="absolute top-3 left-3">
                <PillLabel variant="orange">{categoryLabel}</PillLabel>
              </div>
            </div>

            <div className="p-gutter-lg flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="menu-modal-title"
                  className="font-headline text-headline-md text-pure-white uppercase"
                >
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

              <p className="text-body-md text-cream">{item.description}</p>

              <div className="rounded-md bg-charcoal border border-dark-border px-gutter-md py-3 flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-cream/80 uppercase tracking-wider">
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
                  variant="primary"
                  size="md"
                  glow
                  icon={<MessageCircle className="w-4 h-4" />}
                >
                  Ask on WhatsApp
                </Button>
                <Button
                  href={CONTACT.phoneHref}
                  variant="secondary"
                  size="md"
                  icon={<Phone className="w-4 h-4" />}
                >
                  Call {CONTACT.phoneDisplay}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
