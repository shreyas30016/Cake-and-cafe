import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { CAKE_WEIGHTS, type CakeCatalogItem, type CakeWeightId } from '../../data/builder';
import { buildWhatsAppUrl } from '../../data/contact';
import { Button, DemoImage } from '../kit';

export interface CakeOrderModalProps {
  cake: CakeCatalogItem | null;
  onClose: () => void;
}

export function CakeOrderModal({ cake, onClose }: CakeOrderModalProps) {
  const [selectedWeight, setSelectedWeight] = useState<CakeWeightId | null>(null);
  const [messageOnCake, setMessageOnCake] = useState<string>('');
  const [dateNeeded, setDateNeeded] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cake) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cake, onClose]);

  if (!cake) return null;

  const toggleWeight = (id: CakeWeightId) => {
    setSelectedWeight((prev) => (prev === id ? null : id));
  };

  const detailLines: string[] = [];
  if (selectedWeight) {
    const weightObj = CAKE_WEIGHTS.find((w) => w.id === selectedWeight);
    if (weightObj) detailLines.push(`Weight: ${weightObj.label}`);
  }
  if (messageOnCake.trim()) {
    detailLines.push(`Message on cake: "${messageOnCake.trim()}"`);
  }
  if (dateNeeded.trim()) {
    detailLines.push(`Date needed: ${dateNeeded.trim()}`);
  }
  if (customerName.trim()) {
    detailLines.push(`Name: ${customerName.trim()}`);
  }

  const whatsappMessage =
    detailLines.length > 0
      ? `Hi 7th Heaven, I would like to order the ${cake.name} cake.\n${detailLines.join('\n')}`
      : `Hi 7th Heaven, I would like to order the ${cake.name} cake. Please share details.`;

  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cake-order-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs"
      style={{ backgroundColor: 'rgba(30, 21, 18, 0.82)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-xl bg-pure-white text-charcoal border border-cream-border shadow-xl overflow-hidden max-h-[88svh] overflow-y-auto">
        <div className="p-4 sm:p-6 flex flex-col gap-3.5">
          {/* Header with selected cake thumbnail */}
          <div className="flex items-center justify-between gap-3 border-b border-cream-border pb-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-14 h-14 rounded-md overflow-hidden border border-cream-border bg-warm-cream shrink-0">
                <DemoImage
                  imageKey={cake.image}
                  label={cake.name}
                  iconKind="cake"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3
                  id="cake-order-modal-title"
                  className="font-title text-title-md font-bold text-charcoal truncate"
                >
                  {cake.name}
                </h3>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Add details (optional)
                </p>
              </div>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg border border-cream-border bg-warm-cream text-charcoal flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* 4 Optional Fields */}
          <div className="flex flex-col gap-3.5">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-charcoal">
                Weight
              </span>
              <div role="group" aria-label="Weight (optional)" className="grid grid-cols-3 gap-2">
                {CAKE_WEIGHTS.map((w) => {
                  const active = selectedWeight === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleWeight(w.id)}
                      className={`min-h-[44px] rounded-lg px-2 py-2 font-label text-label-sm border interactive-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal ${
                        active
                          ? 'bg-charcoal text-pure-white border-charcoal'
                          : 'bg-warm-cream text-charcoal border-cream-border hover:border-charcoal'
                      }`}
                    >
                      {w.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="modal-cake-message" className="font-label text-label-sm text-charcoal">
                Message on cake
              </label>
              <input
                id="modal-cake-message"
                type="text"
                maxLength={40}
                value={messageOnCake}
                onChange={(e) => setMessageOnCake(e.target.value)}
                placeholder="e.g. Happy Birthday!"
                className="min-w-0 w-full min-h-[44px] rounded-lg bg-warm-cream text-charcoal placeholder:text-light-on-surface-variant px-3 py-2 text-body-sm border border-cream-border focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label htmlFor="modal-cake-date" className="font-label text-label-sm text-charcoal">
                  Date needed
                </label>
                <input
                  id="modal-cake-date"
                  type="date"
                  value={dateNeeded}
                  onChange={(e) => setDateNeeded(e.target.value)}
                  className="min-w-0 max-w-full w-full min-h-[44px] rounded-lg bg-warm-cream text-charcoal px-3 py-2 text-body-sm border border-cream-border focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label htmlFor="modal-cake-name" className="font-label text-label-sm text-charcoal">
                  Your name
                </label>
                <input
                  id="modal-cake-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="min-w-0 w-full min-h-[44px] rounded-lg bg-warm-cream text-charcoal placeholder:text-light-on-surface-variant px-3 py-2 text-body-sm border border-cream-border focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 pt-2 border-t border-cream-border">
            <Button
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              variant="primary"
              size="lg"
              icon={<MessageCircle className="w-4 h-4" />}
              className="w-full min-h-[44px]"
            >
              Send on WhatsApp
            </Button>
            <p className="text-body-sm text-light-on-surface-variant">
              Price and availability are confirmed on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
