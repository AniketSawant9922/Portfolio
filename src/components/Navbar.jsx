import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { acquireScrollLock } from '../utils/scrollLock';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('#home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const headerRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const prevOpenRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 28);

      const sectionIds = profileData.navLinks.map((item) => item.href.slice(1));
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Lock body scroll only while mobile menu is open, handle Esc, outside tap & focus trap
  useEffect(() => {
    if (!mobileOpen) {
      if (prevOpenRef.current) {
        prevOpenRef.current = false;
        toggleBtnRef.current?.focus();
      }
      return undefined;
    }

    prevOpenRef.current = true;
    const releaseLock = acquireScrollLock();

    const focusTimer = window.setTimeout(() => {
      const firstLink = headerRef.current?.querySelector('nav[aria-label="Mobile navigation"] a');
      firstLink?.focus();
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (e.key === 'Tab' && headerRef.current) {
        const drawerFocusables = headerRef.current.querySelectorAll(
          'button[aria-expanded], nav[aria-label="Mobile navigation"] a'
        );
        if (drawerFocusables.length === 0) return;
        const first = drawerFocusables[0];
        const last = drawerFocusables[drawerFocusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      releaseLock();
    };
  }, [mobileOpen]);

  const handleDesktopNavClick = (href) => {
    setActiveSection(href);
  };

  const handleMobileNavClick = (e, href) => {
    e.preventDefault();
    setActiveSection(href);
    setMobileOpen(false);

    const targetId = href.slice(1);
    window.setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      if (window.location.hash !== href) {
        window.history.replaceState(null, '', href);
      }
    }, 30);
  };

  return (
    <header
      ref={headerRef}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0D12]/90 backdrop-blur-md border-b border-white/[0.07] shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-[#0B0D12]/70 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-[height] duration-300 ${
          isScrolled ? 'h-14' : 'h-16'
        }`}
      >
        {/* Brand Logo with Full Name */}
        <a
          href="#home"
          onClick={() => handleDesktopNavClick('#home')}
          className="flex items-center gap-2.5 min-h-[44px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg shrink-0"
        >
          <span className="w-8 h-8 rounded-lg amber-btn-gradient flex items-center justify-center shadow-[0_0_16px_rgba(245,158,11,0.3)] group-hover:scale-105 transition-transform">
            <span className="text-[#0B0D12] font-extrabold text-sm tracking-tighter">AS</span>
          </span>
          <span className="text-sm sm:text-[15px] font-extrabold tracking-tight text-white whitespace-nowrap">
            {profileData.personal.fullName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5" aria-label="Primary navigation">
          {profileData.navLinks.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleDesktopNavClick(item.href)}
                className={`relative text-[11px] font-semibold uppercase tracking-[0.1em] xl:tracking-[0.12em] transition-colors py-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded ${
                  isActive ? 'text-[#F59E0B]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#F59E0B]"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleDesktopNavClick('#contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[44px] rounded-full border border-[#F59E0B]/60 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#0B0D12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-all duration-200 shadow-[0_0_16px_rgba(245,158,11,0.12)] whitespace-nowrap"
          >
            Let&apos;s Talk
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#141821] border border-white/10 text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (positioned absolutely below header so toggling never shifts page scroll layout) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden absolute inset-x-0 top-full z-40 overflow-y-auto max-h-[calc(100dvh-4rem)] bg-[#0F131B]/98 backdrop-blur-md border-b border-white/10 shadow-2xl"
          >
            <nav className="px-4 py-4 flex flex-col gap-1.5" aria-label="Mobile navigation">
              {profileData.navLinks.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                    className={`px-3.5 py-3 min-h-[44px] flex items-center rounded-lg text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                      isActive
                        ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30'
                        : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => handleMobileNavClick(e, '#contact')}
                className="mt-2 py-3 min-h-[44px] flex items-center justify-center rounded-full amber-btn-gradient text-center text-xs font-bold uppercase tracking-[0.14em] text-[#0B0D12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                Let&apos;s Talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
