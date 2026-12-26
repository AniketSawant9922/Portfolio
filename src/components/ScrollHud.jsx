import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

export default function ScrollHud({ hudState }) {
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
    <>
      {/* Left-side vertical segmented scroll progress meter (desktop wide viewports only so it never overlaps content on tablets/small screens) */}
      <aside
        aria-label="Section scroll timeline"
        className="hidden min-[1400px]:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-start gap-2 pointer-events-auto select-none"
      >
        <div className="flex flex-col gap-1.5 px-2 py-2.5 rounded-xl bg-[#0B0D12]/65 backdrop-blur-md border border-white/[0.08]">
          {hudState.ranges.map((scene, idx) => {
            const isActive = idx === hudState.activeIndex;
            return (
              <a
                key={scene.id}
                href={`#${scene.anchorId}`}
                title={scene.label}
                aria-label={`Jump to ${scene.label}`}
                className="group flex items-center gap-2 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F59E0B] rounded"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-5 bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]'
                      : 'w-2.5 bg-slate-600 group-hover:w-4 group-hover:bg-slate-300'
                  }`}
                />
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-[#F59E0B]'
                      : 'text-slate-400 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {scene.label}
                </span>
              </a>
            );
          })}
        </div>
        <span className="pl-2 text-[10px] font-bold tracking-[0.16em] text-slate-400">
          {hudState.progressPercent}%
        </span>
      </aside>

      {/* Right-side fixed social links rail on wide desktop; inline social strips handle mobile & tablet cleanly */}
      <aside
        aria-label="Quick social links"
        className="hidden min-[1400px]:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
      >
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
                  : 'Email Aniket Sawant'
            }
            title={social.label}
            className="w-11 h-11 rounded-lg bg-[#141821]/88 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors shadow-[0_6px_18px_rgba(0,0,0,0.4)]"
          >
            {getSocialIcon(social.id)}
          </a>
        ))}
      </aside>
    </>
  );
}
