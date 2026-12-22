import { useEffect, useRef, type MouseEvent } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useModalDialog(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;

      if (!dialog.open) {
        dialog.showModal();
      }

      const prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key !== 'Tab') return;
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed');

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialog.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialog.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      };

      dialog.addEventListener('keydown', handleKeyDown);

      return () => {
        dialog.removeEventListener('keydown', handleKeyDown);
        document.documentElement.style.overflow = prevOverflow;
        if (dialog.open) {
          dialog.close();
        }
        const prevEl = previousFocusRef.current;
        if (prevEl && prevEl.isConnected) {
          prevEl.focus({ preventScroll: true });
          requestAnimationFrame(() => {
            if (prevEl.isConnected && document.activeElement !== prevEl && !document.activeElement?.closest('dialog[open]')) {
              prevEl.focus({ preventScroll: true });
            }
          });
        }
      };
    }

    if (dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [isOpen]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return {
    dialogRef,
    handleBackdropClick,
  };
}
