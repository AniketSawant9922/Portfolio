import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Expand, FolderGit2, Layers, Server, X } from 'lucide-react';
import { useBodyScrollLock } from '../utils/scrollLock';

export default function ProjectDetailsModal({
  project,
  isLightboxOpen,
  onClose,
  onOpenLightbox,
  returnFocusRef,
}) {
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const videoRef = useRef(null);

  const isOpen = Boolean(project);
  useBodyScrollLock(isOpen);

  // Pause video automatically when scrolled off-screen inside the modal
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!isOpen || !videoEl || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !videoEl.paused) {
          videoEl.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [isOpen, project]);

  // Focus management, Escape close & Tab focus trap when Lightbox is not capturing events
  useEffect(() => {
    if (!isOpen) return undefined;

    const timer = window.setTimeout(() => {
      if (!isLightboxOpen) {
        closeBtnRef.current?.focus();
      }
    }, 15);

    const handleKeyDown = (e) => {
      if (isLightboxOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], video[controls], [tabindex]:not([tabindex="-1"])'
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

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      if (!isLightboxOpen) {
        returnFocusRef?.current?.focus?.();
      }
    };
  }, [isOpen, isLightboxOpen, onClose, returnFocusRef]);

  const handleClose = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    onClose();
  };

  const content = (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          ref={dialogRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl bg-[#141821] border border-[#F59E0B]/40 shadow-[0_25px_70px_rgba(0,0,0,0.8)] max-h-[90vh] max-h-[90dvh] flex flex-col overflow-hidden"
          >
            {/* Pinned Modal Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-8 pt-5 pb-4 border-b border-white/[0.07] bg-[#141821] shrink-0">
              <div className="space-y-2 min-w-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                  <Layers className="w-3.5 h-3.5" />
                  {project.status}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-lg sm:text-2xl font-extrabold text-white"
                >
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {project.context} • {project.period}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close project details"
                className="shrink-0 w-11 h-11 rounded-lg bg-[#0B0D12] border border-white/15 text-slate-300 hover:text-[#F59E0B] hover:border-[#F59E0B]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="px-5 sm:px-8 py-6 space-y-6 overflow-y-auto overscroll-contain">
              <p className="text-base sm:text-sm leading-relaxed text-slate-300">
                {project.overview}
              </p>

              {/* Visible Features & Architecture Side-by-Side */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 rounded-xl bg-[#0B0D12] border border-white/[0.08] p-4 sm:p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#F59E0B]">
                    Visible Application Features
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture Block */}
                <div className="lg:col-span-5 rounded-xl bg-[#0B0D12] border border-white/[0.08] p-4 sm:p-5 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#F59E0B] flex items-center gap-2">
                    <Server className="w-4 h-4" />
                    Architecture
                  </h4>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Frontend
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.architecture.frontend.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md bg-[#141821] border border-white/10 text-xs font-semibold text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Backend
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.architecture.backend.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md bg-[#141821] border border-white/10 text-xs font-semibold text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/[0.06]">
                      <p className="text-xs leading-relaxed text-amber-300/90">
                        {project.architecture.todo}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Screenshots Gallery (Click to open Accessible Lightbox) */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#F59E0B]">
                  Screenshots Gallery (Click to enlarge)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={(e) => onOpenLightbox(idx, e.currentTarget)}
                      aria-label={`Enlarge ${shot.label}: ${shot.alt}`}
                      className="group min-h-[44px] rounded-xl bg-[#0B0D12] border border-white/10 hover:border-[#F59E0B]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] overflow-hidden text-left transition-colors cursor-pointer"
                    >
                      <div className="relative h-36 bg-[#0B0D12] overflow-hidden">
                        <picture>
                          {shot.webp && <source srcSet={shot.webp} type="image/webp" />}
                          <img
                            src={shot.png}
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </picture>
                        <span className="absolute top-2 right-2 w-8 h-8 rounded-md bg-black/75 border border-white/15 flex items-center justify-center text-slate-200 group-hover:text-[#F59E0B]">
                          <Expand className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <div className="px-3 py-2.5 text-xs font-semibold text-slate-200">
                        {shot.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Demo Video */}
              {project.demoVideo && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#F59E0B]">
                    Demo Video
                  </h4>
                  <div className="rounded-xl bg-[#0B0D12] border border-white/10 overflow-hidden">
                    <video
                      ref={videoRef}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      poster={project.demoVideo.poster}
                      width={project.demoVideo.width}
                      height={project.demoVideo.height}
                      className="w-full h-auto max-h-[380px] bg-black"
                    >
                      <source src={project.demoVideo.src} type="video/mp4" />
                      <p className="p-4 text-xs text-slate-300">
                        Your browser does not support HTML5 MP4 video playback. You can view the
                        project source code on GitHub below.
                      </p>
                    </video>
                  </div>
                </div>
              )}

              {/* Tech Stack & BudgetWise Repo Link Place #3 */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/[0.07]">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md bg-[#0B0D12] border border-white/10 text-xs font-semibold text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View BudgetWise code on GitHub"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full amber-btn-gradient text-[#0B0D12] text-xs font-extrabold uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>View Code</span>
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
