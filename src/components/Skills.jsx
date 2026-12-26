import React from 'react';
import { ExternalLink } from 'lucide-react';
import { profileData } from '../data/profile';
import ScrollReveal from './motion/ScrollReveal';
import { RevealGroup, RevealItem } from './motion/RevealGroup';
import { TechGlyph } from './TechIcons';

export default function Skills() {
  const activeCodingProfiles = profileData.codingProfiles.filter((p) =>
    Boolean(p.url?.trim())
  );

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#0B0D12]/45 via-[#0B0D12]/60 to-[#0B0D12]/45 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal
          amount={0.2}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                TECHNICAL STACK
              </span>
              <span className="w-8 h-[1.5px] bg-[#F59E0B]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Skills &amp; Technologies
            </h2>
          </div>

          {activeCodingProfiles.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeCodingProfiles.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-full bg-[#141821] border border-[#F59E0B]/40 text-xs font-semibold text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#0B0D12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
                >
                  <span>{profile.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          )}
        </ScrollReveal>

        <div className="space-y-8">
          {profileData.skills.categories.map((category) => (
            <div key={category.title} className="space-y-3.5">
              <ScrollReveal amount={0.2}>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
                  {category.title}
                </h3>
              </ScrollReveal>

              <RevealGroup
                amount="some"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4"
              >
                {category.items.map((item) => (
                  <RevealItem key={item.id}>
                    <div className="rounded-xl bg-[#141821]/88 backdrop-blur-md border border-white/[0.08] p-4 flex items-center gap-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.28)] transition-[transform,border-color,box-shadow] duration-300 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#F59E0B]/50 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_14px_30px_rgba(245,158,11,0.14)]">
                      <span className="w-11 h-11 rounded-xl bg-[#0B0D12] border border-white/[0.08] flex items-center justify-center shrink-0">
                        <TechGlyph id={item.id} className="w-6 h-6" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-100">{item.name}</p>
                        <p className="text-[11px] text-slate-400">{item.detail}</p>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
