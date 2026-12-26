import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Calendar, FolderGit2, PlayCircle } from 'lucide-react';
import { projects } from '../data/projects';
import ScrollReveal from './motion/ScrollReveal';
import { RevealGroup, RevealItem } from './motion/RevealGroup';

const ProjectDetailsModal = lazy(() => import('./ProjectDetailsModal'));
const ProjectLightbox = lazy(() => import('./ProjectLightbox'));

function FeaturedProjectCard({ project, onOpenDetails }) {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springX = useSpring(x, { stiffness: 220, damping: 24 });
  const springY = useSpring(y, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(springY, [0, 1], [6, -6]);
  const rotateY = useTransform(springX, [0, 1], [-6, 6]);
  const glareX = useTransform(springX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(springY, [0, 1], ['0%', '100%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(360px circle at ${gx} ${gy}, rgba(245, 158, 11, 0.14), transparent 70%)`
  );

  const allowTilt = canHover && !shouldReduceMotion;

  const handleMouseMove = (e) => {
    if (!allowTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    if (!allowTilt) return;
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.article
        data-project-card
        data-tilt-enabled={allowTilt ? 'true' : 'false'}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          allowTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        whileHover={
          allowTilt
            ? {
                y: -6,
                boxShadow:
                  '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 28px rgba(245, 158, 11, 0.2)',
              }
            : undefined
        }
        whileTap={
          !canHover && !shouldReduceMotion
            ? {
                scale: 0.985,
                boxShadow:
                  '0 18px 42px rgba(0, 0, 0, 0.5), 0 0 24px rgba(245, 158, 11, 0.24)',
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="group relative rounded-2xl bg-[#141821]/88 backdrop-blur-md border border-[#F59E0B]/35 hover:border-[#F59E0B]/70 focus-within:border-[#F59E0B] focus-within:shadow-[0_0_28px_rgba(245,158,11,0.22)] p-5 sm:p-8 shadow-[0_22px_55px_rgba(0,0,0,0.5)] transition-colors overflow-hidden"
      >
        {allowTilt && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: glareBackground }}
          />
        )}

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left: Cover Image (screenshot-2 WebP with PNG fallback) */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={(e) => onOpenDetails(project, e.currentTarget)}
              aria-label={`Open ${project.title} details and gallery`}
              className="block w-full min-h-[44px] rounded-xl bg-[#0B0D12] border border-white/[0.1] hover:border-[#F59E0B]/55 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors cursor-pointer text-left"
            >
              <picture>
                {project.coverImage.webp && (
                  <source srcSet={project.coverImage.webp} type="image/webp" />
                )}
                <img
                  src={project.coverImage.png}
                  alt={project.coverImage.alt}
                  width={project.coverImage.width}
                  height={project.coverImage.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </picture>
              <div className="px-4 py-2.5 bg-[#0B0D12]/95 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
                <span>Analytics &amp; Demo Inside</span>
                <span className="text-[#F59E0B] font-semibold inline-flex items-center gap-1">
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>3 Screenshots + Demo Video</span>
                </span>
              </div>
            </button>
          </div>

          {/* Right: Title, Dates, Description, Tech Chips & Buttons */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                {project.status}
              </span>
              <span className="text-xs text-slate-300 inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                {project.period}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              {project.title}
            </h3>

            <p className="text-base sm:text-sm leading-relaxed text-slate-300">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md bg-[#0B0D12] border border-white/[0.08] text-xs font-semibold text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {/* BudgetWise Repo Link Place #1: View Code on Project Card */}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View BudgetWise source code on GitHub"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full amber-btn-gradient text-[#0B0D12] text-xs font-extrabold uppercase tracking-[0.12em] shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_28px_rgba(245,158,11,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141821] transition-all"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>View Code</span>
              </a>

              <button
                type="button"
                onClick={(e) => onOpenDetails(project, e.currentTarget)}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#0B0D12] border border-white/15 hover:border-[#F59E0B]/60 text-xs font-bold uppercase tracking-[0.12em] text-slate-100 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors cursor-pointer"
              >
                <span>View Details</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [hasLoadedDetails, setHasLoadedDetails] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [hasLoadedLightbox, setHasLoadedLightbox] = useState(false);
  const detailsReturnFocusRef = useRef(null);
  const lightboxReturnFocusRef = useRef(null);

  const handleOpenDetails = useCallback((project, triggerEl) => {
    detailsReturnFocusRef.current = triggerEl || null;
    setHasLoadedDetails(true);
    setSelectedProject(project);
  }, []);

  const closeDetailsModal = useCallback(() => {
    setLightboxIndex(null);
    setSelectedProject(null);
  }, []);

  const handleOpenLightbox = useCallback((idx, buttonEl) => {
    lightboxReturnFocusRef.current = buttonEl;
    setHasLoadedLightbox(true);
    setLightboxIndex(idx);
  }, []);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#0B0D12]/45 via-[#0B0D12]/60 to-[#0B0D12]/45 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal amount={0.2} className="mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
              FEATURED PROJECT
            </span>
            <span className="w-8 h-[1.5px] bg-[#F59E0B]" />
          </div>
          <h2 className="text-[clamp(1.5rem,3vw,1.875rem)] font-extrabold text-white">
            Applied Software Engineering
          </h2>
        </ScrollReveal>

        <RevealGroup amount="some" stagger={0.1} className="space-y-6">
          {projects.map((project) => (
            <RevealItem key={project.id}>
              <FeaturedProjectCard project={project} onOpenDetails={handleOpenDetails} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* Lazy-loaded Details Modal & Accessible Gallery Lightbox */}
      {hasLoadedDetails && (
        <Suspense fallback={null}>
          <ProjectDetailsModal
            project={selectedProject}
            isLightboxOpen={lightboxIndex !== null}
            onClose={closeDetailsModal}
            onOpenLightbox={handleOpenLightbox}
            returnFocusRef={detailsReturnFocusRef}
          />
        </Suspense>
      )}

      {hasLoadedLightbox && (
        <Suspense fallback={null}>
          <ProjectLightbox
            images={selectedProject?.screenshots || []}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onChangeIndex={setLightboxIndex}
            returnFocusRef={lightboxReturnFocusRef}
          />
        </Suspense>
      )}
    </section>
  );
}
