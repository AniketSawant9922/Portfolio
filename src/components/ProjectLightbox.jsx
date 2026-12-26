import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useBodyScrollLock } from '../utils/scrollLock';

export default function ProjectLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
  returnFocusRef,
}) {
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const current = isOpen ? images[activeIndex] : null;
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    // Focus close button on open
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % images.length);
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    // Capture phase so Escape closes Lightbox without bubbling to parent modal
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown, true);
      returnFocusRef?.current?.focus?.();
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex, returnFocusRef]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches.length !== 1 || images.length <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        onChangeIndex((activeIndex + 1) % images.length);
      } else {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    }
  };

  const content = (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          ref={dialogRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot ${activeIndex + 1} of ${images.length}: ${current.label || current.alt}`}
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex flex-col items-center gap-4"
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between gap-4 text-slate-200">
              <span className="text-xs sm:text-sm font-semibold text-amber-300">
                {activeIndex + 1} / {images.length} — {current.label}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close enlarged screenshot"
                className="w-11 h-11 rounded-xl bg-[#141821] border border-white/15 text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative w-full flex items-center justify-center">
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                  aria-label="Previous screenshot"
                  className="hidden sm:flex absolute left-2 z-10 w-11 h-11 rounded-full bg-[#141821]/90 border border-white/15 text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <picture className="max-h-[72vh] max-h-[72dvh] flex items-center justify-center">
                {current.webp && <source srcSet={current.webp} type="image/webp" />}
                <img
                  src={current.png}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className="max-h-[72vh] max-h-[72dvh] w-auto max-w-full object-contain rounded-xl border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.8)] bg-[#0B0D12]"
                />
              </picture>

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                  aria-label="Next screenshot"
                  className="hidden sm:flex absolute right-2 z-10 w-11 h-11 rounded-full bg-[#141821]/90 border border-white/15 text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Mobile/Caption Navigation */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
              <p className="text-xs text-slate-300 text-center sm:text-left">{current.alt}</p>
              {images.length > 1 && (
                <div className="flex sm:hidden items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                    aria-label="Previous screenshot"
                    className="px-4 py-2 min-h-[44px] rounded-lg bg-[#141821] border border-white/15 text-xs font-semibold text-slate-200"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                    aria-label="Next screenshot"
                    className="px-4 py-2 min-h-[44px] rounded-lg bg-[#141821] border border-white/15 text-xs font-semibold text-slate-200"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}
