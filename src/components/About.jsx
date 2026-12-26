import React, { useState } from 'react';
import { Download, GraduationCap, Mail, MapPin, Sparkles, User } from 'lucide-react';
import { profileData } from '../data/profile';
import ScrollReveal from './motion/ScrollReveal';
import { RevealGroup, RevealItem } from './motion/RevealGroup';

export default function About() {
  const [resumeNote, setResumeNote] = useState('');

  const handleDownloadResume = async (e) => {
    try {
      const response = await fetch(profileData.personal.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        e.preventDefault();
        setResumeNote(
          `Resume PDF not found at public${profileData.personal.resumeUrl} yet. Place your PDF file there to enable instant download.`
        );
        setTimeout(() => setResumeNote(''), 5000);
      }
    } catch {
      // Allow browser default download link behavior if HEAD check is blocked
    }
  };

  const getRowIcon = (key) => {
    switch (key) {
      case 'email':
        return <Mail className="w-4 h-4 text-[#F59E0B]" />;
      case 'location':
        return <MapPin className="w-4 h-4 text-[#F59E0B]" />;
      case 'college':
        return <GraduationCap className="w-4 h-4 text-[#F59E0B]" />;
      case 'availability':
        return <Sparkles className="w-4 h-4 text-[#F59E0B]" />;
      default:
        return <User className="w-4 h-4 text-[#F59E0B]" />;
    }
  };

  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 bg-gradient-to-b from-[#0B0D12]/50 via-[#0B0D12]/65 to-[#0B0D12]/50 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Soft Readability Fade + Stats + Resume Button */}
        <div className="lg:col-span-7 space-y-6">
          <ScrollReveal amount="some" className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                {profileData.about.eyebrow}
              </span>
              <span className="w-8 h-[1.5px] bg-[#F59E0B]" />
            </div>

            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-white leading-tight">
              {profileData.about.heading}
            </h2>

            <div className="space-y-3.5 text-base sm:text-[15.5px] leading-relaxed text-slate-300">
              {profileData.about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </ScrollReveal>

          {/* 4 Authentic Stats Cards */}
          <RevealGroup className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1" amount={0.2}>
            {profileData.about.stats.map((stat) => (
              <RevealItem key={stat.label}>
                <div className="h-full p-4 rounded-xl bg-[#141821]/88 backdrop-blur-md border border-white/[0.08] hover:border-[#F59E0B]/45 hover:shadow-[0_10px_28px_rgba(245,158,11,0.1)] transition-all">
                  <div className="text-lg sm:text-xl font-extrabold text-[#F59E0B] tracking-tight">
                    {stat.value}
                    {stat.suffix && (
                      <span className="text-xs font-semibold text-amber-300 ml-0.5">
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-1 leading-snug">{stat.label}</div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Download Resume CTA */}
          <ScrollReveal delay={0.1} amount={0.2} className="pt-1 space-y-2">
            <a
              href={profileData.personal.resumeUrl}
              download={profileData.personal.resumeFileName}
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-full bg-[#141821]/90 border border-[#F59E0B]/55 text-xs font-bold uppercase tracking-[0.13em] text-slate-100 hover:bg-[#F59E0B] hover:text-[#0B0D12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-all duration-200 shadow-[0_0_20px_rgba(245,158,11,0.12)]"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4" />
            </a>
            {resumeNote && (
              <p className="text-xs text-amber-300" role="status">
                {resumeNote}
              </p>
            )}
          </ScrollReveal>
        </div>

        {/* Right Column: Personal Information Card + Signature */}
        <ScrollReveal className="lg:col-span-5 space-y-5" amount="some" delay={0.1}>
          <div className="relative overflow-hidden rounded-2xl card-corner-glow border border-white/[0.08] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-4 w-28 h-20 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(#F59E0B 1.2px, transparent 1.2px)',
                backgroundSize: '8px 8px',
              }}
            />

            <div className="space-y-4 relative z-10">
              {profileData.about.infoRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-start gap-3.5 pb-3.5 last:pb-0 border-b last:border-b-0 border-white/[0.06]"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#0B0D12] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    {getRowIcon(row.key)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
                      {row.label}:
                    </p>
                    {row.isEmail ? (
                      <a
                        href={`mailto:${row.value}`}
                        className="text-sm font-medium text-slate-100 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded transition-colors break-words"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-slate-100 leading-snug">{row.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <span className="font-signature text-3xl sm:text-4xl text-[#F59E0B] select-none">
              {profileData.personal.signature}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-semibold">
              Pune • SPPU
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
