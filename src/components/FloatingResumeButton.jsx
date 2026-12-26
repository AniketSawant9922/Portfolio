import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download } from 'lucide-react';
import { profileData } from '../data/profile';

export default function FloatingResumeButton() {
  const [pastHero, setPastHero] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);
  const [note, setNote] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const heroEl = document.getElementById('home');
      const threshold = heroEl ? Math.max(360, heroEl.offsetHeight * 0.72) : 480;
      setPastHero(window.scrollY > threshold);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Hide floating CTA when Contact form or Footer is visible so it never overlaps buttons/inputs
    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      const visibleMap = new Set();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleMap.add(entry.target);
            } else {
              visibleMap.delete(entry.target);
            }
          });
          setNearBottom(visibleMap.size > 0);
        },
        { threshold: 0.08 }
      );

      const contactEl = document.getElementById('contact');
      const footerEl = document.querySelector('footer');
      if (contactEl) observer.observe(contactEl);
      if (footerEl) observer.observe(footerEl);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  const handleClick = async (e) => {
    try {
      const response = await fetch(profileData.personal.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        e.preventDefault();
        setNote(`Add public${profileData.personal.resumeUrl} to enable download.`);
        setTimeout(() => setNote(''), 3500);
      }
    } catch {
      // Allow default link download
    }
  };

  const visible = pastHero && !nearBottom;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.22 }}
          style={{
            bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
            right: 'calc(1rem + env(safe-area-inset-right, 0px))',
          }}
          className="fixed z-30 flex flex-col items-end gap-2"
        >
          {note && (
            <span
              role="status"
              className="px-3 py-1.5 rounded-lg bg-[#141821] border border-[#F59E0B]/40 text-[11px] text-amber-300 shadow-lg"
            >
              {note}
            </span>
          )}
          <a
            href={profileData.personal.resumeUrl}
            download={profileData.personal.resumeFileName}
            onClick={handleClick}
            aria-label="Download Resume PDF"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-[#141821]/92 backdrop-blur-md border border-[#F59E0B]/55 text-xs font-bold uppercase tracking-[0.11em] text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#0B0D12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] shadow-[0_12px_32px_rgba(0,0,0,0.55)] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
