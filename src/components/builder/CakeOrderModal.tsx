import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Rotate3d, X } from 'lucide-react';
import { CAKE_WEIGHTS, type CakeCatalogItem, type CakeWeightId } from '../../data/builder';
import { buildWhatsAppUrl } from '../../data/contact';
import { Button, DemoImage, WhatsAppIcon } from '../kit';
import { useModalDialog } from '../kit/useModalDialog';
import { canRenderWebGL } from '../three/webglSupport';

const LazyModalCakePreview3D = lazy(() =>
  import('../three/ModalCakePreview3D').then((m) => ({ default: m.ModalCakePreview3D }))
);

export interface CakeOrderModalProps {
  cake: CakeCatalogItem | null;
  onClose: () => void;
}

export function CakeOrderModal({ cake, onClose }: CakeOrderModalProps) {
  const [selectedWeight, setSelectedWeight] = useState<CakeWeightId | null>(null);
  const [messageOnCake, setMessageOnCake] = useState<string>('');
  const [dateNeeded, setDateNeeded] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [previewMode, setPreviewMode] = useState<'3d' | 'photo'>(() =>
    canRenderWebGL() ? '3d' : 'photo'
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { dialogRef, handleBackdropClick } = useModalDialog(Boolean(cake), onClose);

  useEffect(() => {
    if (cake) {
      closeBtnRef.current?.focus();
    }
  }, [cake]);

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
      ? `Hello EditoLabs, we tried the ${cake.name} cake demo (${detailLines.join(', ')}) and we are interested in working with you for `
      : `Hello EditoLabs, we tried the ${cake.name} cake demo and we are interested in working with you for `;

  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  const photoFallback = (
    <div className="relative w-full h-[200px] sm:h-[220px] rounded-lg overflow-hidden border border-cream-border bg-warm-cream">
      <DemoImage
        imageKey={cake.image}
        label={cake.name}
        iconKind="cake"
        loading="eager"
        sizes="(max-width: 639px) 90vw, 480px"
        className="w-full h-full object-cover"
      />
    </div>
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cake-order-modal-title"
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
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full rounded-xl bg-pure-white text-charcoal border border-cream-border shadow-xl overflow-hidden max-h-[88svh] overflow-y-auto overscroll-contain"
      >
        <div className="p-4 sm:p-6 flex flex-col gap-3.5">
          {/* Header with selected cake title & 3D/Photo view switch */}
          <div className="flex items-center justify-between gap-2.5 border-b border-cream-border pb-3">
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

            <div className="flex items-center gap-2 shrink-0">
              {canRenderWebGL() && (
                <button
                  type="button"
                  onClick={() => setPreviewMode((m) => (m === '3d' ? 'photo' : '3d'))}
                  aria-label={previewMode === '3d' ? 'Show cake photo' : 'Show interactive 3D cake'}
                  className="min-h-[44px] rounded-full border border-cream-border bg-warm-cream text-charcoal px-3.5 inline-flex items-center gap-1.5 font-label text-label-sm interactive-press hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  {previewMode === '3d' ? (
                    <>
                      <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Photo</span>
                    </>
                  ) : (
                    <>
                      <Rotate3d className="w-4 h-4 text-deep-brick shrink-0" aria-hidden="true" />
                      <span>3D View</span>
                    </>
                  )}
                </button>
              )}

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close popup"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-cream-border bg-warm-cream text-charcoal flex items-center justify-center interactive-press hover:border-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Live 3D / Photo Stage */}
          {previewMode === '3d' ? (
            <Suspense fallback={photoFallback}>
              <LazyModalCakePreview3D
                cakeId={cake.id}
                weight={selectedWeight}
                message={messageOnCake}
                fallback={photoFallback}
              />
            </Suspense>
          ) : (
            photoFallback
          )}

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
              variant="whatsapp"
              size="lg"
              icon={<WhatsAppIcon className="w-4 h-4" />}
              className="w-full min-h-[44px]"
            >
              Send on WhatsApp
            </Button>
            <p className="text-body-sm text-light-on-surface-variant">
              Price and availability are confirmed on WhatsApp.
            </p>
          </div>
        </div>
      </motion.div>
    </dialog>
  );
}
