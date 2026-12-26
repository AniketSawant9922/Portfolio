import React, { useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  LayoutGrid,
  Linkedin,
  Mail,
  User,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { TechGlyph } from './TechIcons';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const [resumeNote, setResumeNote] = useState('');
  const [canHover, setCanHover] = useState(false);

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const badgeParallaxX = useTransform(smoothX, [-0.5, 0.5], [7, -7]);
  const badgeParallaxY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const allowParallax = canHover && !shouldReduceMotion;

  const handleMouseMove = (e) => {
    if (!allowParallax) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    if (!allowParallax) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleDownloadResume = async (e) => {
    try {
      const response = await fetch(profileData.personal.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        e.preventDefault();
        setResumeNote(
          `Place your resume PDF at public${profileData.personal.resumeUrl} to enable instant download.`
        );
        setTimeout(() => setResumeNote(''), 4500);
      }
    } catch {
      // Allow browser default download behavior if HEAD check fails
    }
  };

  const activeCodingProfiles = profileData.codingProfiles.filter((item) =>
    Boolean(item.url?.trim())
  );

  const getSocialIcon = (id) => {
    switch (id) {
      case 'github':
        return <Github className="w-4 h-4" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      default:
        return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#0B0D12]/25 border-b border-white/[0.06]"
    >
      {/* Subtle dark gradient fade behind left copy for WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-[#0B0D12]/80 via-[#0B0D12]/50 to-transparent"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <motion.div
          className="lg:col-span-6 space-y-5 text-left z-10"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow + High-Visibility Availability Badge for Recruiters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F59E0B]">
                HELLO, I&apos;M
              </span>
              <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-400/40 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-300 hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition-colors"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
              </span>
              <span>{profileData.personal.availability}</span>
            </a>
          </div>

          {/* Name, Role & Value Proposition */}
          <div className="space-y-2.5">
            <h1 className="text-[clamp(2rem,5.5vw,3.35rem)] font-extrabold tracking-tight leading-[1.08] text-white">
              {profileData.personal.fullName}
            </h1>

            <p className="text-base sm:text-lg font-semibold text-slate-100 leading-snug">
              <span>{profileData.personal.role}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-4 sm:h-5 bg-[#F59E0B] animate-pulse align-middle ml-1.5"
              />
            </p>

            <p className="text-base sm:text-[17px] font-medium text-amber-300">
              {profileData.personal.heroHeadline}
            </p>
          </div>

          {/* Concise Background Intro */}
          <p className="text-base sm:text-[15.5px] leading-relaxed text-slate-300 max-w-xl">
            {profileData.personal.tagline}
          </p>

          {/* Primary Action Buttons: Download Resume (primary), View Projects, Hire Me */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={profileData.personal.resumeUrl}
              download={profileData.personal.resumeFileName}
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full amber-btn-gradient text-[#0B0D12] text-xs font-extrabold uppercase tracking-[0.12em] shadow-[0_0_24px_rgba(245,158,11,0.3)] hover:shadow-[0_0_32px_rgba(245,158,11,0.5)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D12] transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#141821]/90 border border-white/15 text-slate-100 text-xs font-bold uppercase tracking-[0.12em] hover:border-[#F59E0B]/60 hover:text-[#F59E0B] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-all duration-200"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>View Projects</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-5 py-3 min-h-[44px] rounded-full bg-transparent border border-[#F59E0B]/45 text-[#F59E0B] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#F59E0B]/10 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-all duration-200"
            >
              <span>Hire Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {resumeNote && (
            <p className="text-xs text-amber-300" role="status">
              {resumeNote}
            </p>
          )}

          {/* Real GitHub, LinkedIn & Email Links Under Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            {profileData.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={
                  social.id === 'github'
                    ? 'Aniket Sawant GitHub profile'
                    : social.id === 'linkedin'
                      ? 'Aniket Sawant LinkedIn profile'
                      : 'Send email to Aniket Sawant'
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#141821]/90 border border-white/15 text-xs font-medium text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
              >
                {getSocialIcon(social.id)}
                <span>{social.label}</span>
              </a>
            ))}

            {activeCodingProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.label} profile`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#141821]/90 border border-white/15 text-xs font-medium text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{profile.label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Clean Circular Photo Frame + Smooth Orbital Ring + Open to Internships Tag */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[340px] sm:min-h-[420px] lg:min-h-[450px]">
          <motion.div
            style={allowParallax ? { x: parallaxX, y: parallaxY } : undefined}
            className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[400px] lg:h-[400px] flex items-center justify-center"
          >
            {/* Outer Subtle Orbital Ring */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-[#F59E0B]/25"
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#F59E0B] shadow-[0_0_12px_#F59E0B]" />
            </motion.div>

            {/* Thin Glowing Orange Ring */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-4 sm:inset-5 rounded-full border-[2px] border-[#F59E0B]/70 shadow-[0_0_40px_rgba(245,158,11,0.22),inset_0_0_24px_rgba(245,158,11,0.08)]"
            />

            {/* Real Photograph Frame (with explicit dimensions to prevent CLS) */}
            <div className="relative z-10 w-[230px] h-[230px] sm:w-[285px] sm:h-[285px] lg:w-[315px] lg:h-[315px] rounded-full overflow-hidden flex items-center justify-center bg-[#141821] border border-[#F59E0B]/30 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
              {!imgFailed ? (
                <picture className="w-full h-full">
                  {profileData.personal.profileWebp && (
                    <source srcSet={profileData.personal.profileWebp} type="image/webp" />
                  )}
                  <img
                    src={profileData.personal.profileImage}
                    alt={`${profileData.personal.fullName} — Java Developer`}
                    width={315}
                    height={315}
                    decoding="async"
                    fetchPriority="high"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top scale-[1.03] select-none"
                  />
                </picture>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center px-8 text-center bg-[#141821]">
                  <div className="w-16 h-16 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 flex items-center justify-center mb-3">
                    <User className="w-8 h-8 text-[#F59E0B]" />
                  </div>
                  <p className="text-xs font-bold text-slate-200">{profileData.personal.fullName}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0B0D12]/65 to-transparent"
              />
            </div>

            {/* Small Floating Status Tag */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-[#141821]/95 backdrop-blur-md border border-[#F59E0B]/40 shadow-[0_10px_28px_rgba(0,0,0,0.6)] flex items-center gap-2 whitespace-nowrap">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
              </span>
              <span className="text-[11px] font-bold tracking-wide text-slate-100">
                {profileData.personal.heroTag}
              </span>
            </div>

            {/* Floating Technology Badges */}
            {profileData.heroBadges.map((badge, index) => (
              <motion.div
                key={badge.id}
                style={allowParallax ? { x: badgeParallaxX, y: badgeParallaxY } : undefined}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: [0, index % 2 === 0 ? -7 : 7, 0],
                      }
                }
                transition={{
                  duration: 4.2 + (index % 3) * 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: badge.delay * 0.4,
                }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                className={`absolute z-20 ${badge.positionClass} px-2.5 py-1.5 rounded-xl bg-[#141821]/92 backdrop-blur-md border border-white/10 shadow-[0_10px_24px_rgba(0,0,0,0.5)] flex items-center gap-2 select-none hover:border-[#F59E0B]/45 transition-colors`}
              >
                <span className="w-5 h-5 rounded-md bg-[#0B0D12] border border-white/[0.08] flex items-center justify-center">
                  <TechGlyph id={badge.id} className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-semibold text-slate-100 whitespace-nowrap">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
