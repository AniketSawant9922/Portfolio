import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import { useBodyScrollLock } from '../utils/scrollLock';

export default function CertificateLightbox({ certificate, onClose, returnFocusRef }) {
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const isOpen = Boolean(certificate);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown, true);
      returnFocusRef?.current?.focus?.();
    };
  }, [isOpen, onClose, returnFocusRef]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches.length !== 1) return;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    if (dy > 80 && dy > Math.abs(dx) * 1.4) {
      onClose();
    }
  };

  const content = (
    <AnimatePresence>
      {isOpen && certificate && (
        <motion.div
          ref={dialogRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          className="fixed inset-0 z-[70] bg-black/88 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] max-h-[92dvh] rounded-2xl bg-[#141821] border border-[#F59E0B]/40 shadow-[0_25px_75px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"
          >
            {/* Pinned Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/[0.08] bg-[#141821] shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                  {certificate.issuer} • {certificate.dateLabel}
                </p>
                <h3
                  id="cert-lightbox-title"
                  className="text-base sm:text-lg font-extrabold text-white mt-0.5"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="shrink-0 w-11 h-11 rounded-lg bg-[#0B0D12] border border-white/15 text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preview Body */}
            <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain flex-1 flex flex-col items-center gap-4 bg-[#0B0D12]/80">
              <img
                src={certificate.fileType === 'image' ? certificate.fileUrl : certificate.thumbUrl}
                alt={certificate.alt}
                width={certificate.imageWidth || certificate.thumbWidth}
                height={certificate.imageHeight || certificate.thumbHeight}
                className="max-h-[58vh] max-h-[58dvh] w-auto max-w-full object-contain rounded-xl border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
              />

              {certificate.verifyNote && (
                <p className="text-xs text-slate-300 text-center max-w-xl break-words">
                  {certificate.verifyNote}
                </p>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-5 sm:px-7 py-4 border-t border-white/[0.08] bg-[#141821] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-slate-400">
                {certificate.issuedLabel || certificate.dateLabel}
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={certificate.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open full ${certificate.fileType === 'pdf' ? 'PDF' : 'image'} for ${certificate.title}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full amber-btn-gradient text-[#0B0D12] text-xs font-extrabold uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <FileText className="w-4 h-4" />
                  <span>
                    {certificate.fileType === 'pdf' ? 'Open PDF in New Tab' : 'Open Full Image'}
                  </span>
                </a>

                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${certificate.title} at ${certificate.issuer}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-[#0B0D12] border border-[#F59E0B]/45 hover:bg-[#F59E0B]/10 text-xs font-bold uppercase tracking-wider text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}
