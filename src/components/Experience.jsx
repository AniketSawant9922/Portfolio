import React from 'react';
import { Briefcase, Calendar, CheckCircle2, ExternalLink, Laptop } from 'lucide-react';
import { profileData } from '../data/profile';
import ScrollReveal from './motion/ScrollReveal';
import { RevealGroup, RevealItem } from './motion/RevealGroup';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#0B0D12]/45 via-[#0B0D12]/60 to-[#0B0D12]/45 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal amount={0.2} className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F59E0B]">
              EXPERIENCE
            </span>
            <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Internship &amp; Practical Training
          </h2>
        </ScrollReveal>

        <RevealGroup amount="some" className="max-w-4xl mx-auto space-y-6">
          {profileData.experience.map((exp) => (
            <RevealItem key={exp.id}>
              <div className="relative pl-7 sm:pl-10 border-l-2 border-[#F59E0B]/40">
                {/* Timeline Node */}
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full amber-btn-gradient ring-4 ring-[#0B0D12] shadow-[0_0_14px_rgba(245,158,11,0.6)]" />

                <div className="rounded-2xl card-corner-glow border border-white/[0.08] hover:border-[#F59E0B]/40 p-6 sm:p-7 shadow-[0_16px_40px_rgba(0,0,0,0.4)] transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-white/[0.06]">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F59E0B] mb-1">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{exp.organization}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">{exp.role}</h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0D12] border border-white/10 text-xs font-medium text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-semibold text-[#F59E0B]">
                        <Laptop className="w-3.5 h-3.5" />
                        {exp.stackFocus}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet.text}
                        className="flex items-start gap-3 text-base sm:text-[15px] leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>
                          {bullet.text}
                          {/* BudgetWise Repo Link Place #2: Small "Source code" link in Experience bullet */}
                          {bullet.linkUrl && (
                            <>
                              {' '}
                              <a
                                href={bullet.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="BudgetWise source code on GitHub"
                                className="inline-flex items-center gap-1 font-semibold text-[#F59E0B] hover:text-amber-300 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
                              >
                                <span>{bullet.linkLabel}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
