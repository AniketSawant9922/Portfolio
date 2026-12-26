import React, { Suspense, lazy, useRef, useState } from 'react';
import { Award, ExternalLink, Eye, FolderOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { profileData } from '../data/profile';
import { CERTIFICATES_DRIVE_URL, certificates } from '../data/certificates';
import ScrollReveal from './motion/ScrollReveal';
import { RevealGroup, RevealItem } from './motion/RevealGroup';

const CertificateLightbox = lazy(() => import('./CertificateLightbox'));

export default function EducationAndCertifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [hasLoadedLightbox, setHasLoadedLightbox] = useState(false);
  const returnFocusRef = useRef(null);

  const handleOpenCert = (cert, buttonEl) => {
    returnFocusRef.current = buttonEl;
    setHasLoadedLightbox(true);
    setSelectedCert(cert);
  };

  return (
    <>
      {/* Education Landmark */}
      <section
        id="education"
        className="py-16 sm:py-20 bg-gradient-to-b from-[#0B0D12]/50 via-[#0B0D12]/65 to-[#0B0D12]/50 border-b border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal amount={0.2} className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F59E0B]">
                ACADEMIC BACKGROUND
              </span>
              <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Education</h2>
          </ScrollReveal>

          <RevealGroup amount="some" className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {profileData.education.map((edu) => (
              <RevealItem key={edu.id}>
                <div
                  className={`h-full rounded-2xl card-corner-glow backdrop-blur-md border p-6 flex flex-col justify-between transition-colors ${
                    edu.current
                      ? 'border-[#F59E0B]/45 shadow-[0_16px_38px_rgba(245,158,11,0.08)]'
                      : 'border-white/[0.08] hover:border-[#F59E0B]/35'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-10 h-10 rounded-xl bg-[#0B0D12] border border-[#F59E0B]/25 flex items-center justify-center">
                        <GraduationCap className="w-5 h-5 text-[#F59E0B]" />
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#0B0D12] border border-white/10 text-[11px] font-semibold text-slate-300">
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">{edu.institution}</p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
                    <span
                      className={
                        edu.current
                          ? 'text-xs font-extrabold text-[#F59E0B]'
                          : 'text-[11px] font-medium text-slate-500'
                      }
                    >
                      {edu.scoreLabel}
                    </span>
                    {edu.current && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        Pursuing (TE)
                      </span>
                    )}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Certifications Landmark */}
      <section
        id="certifications"
        className="py-16 sm:py-20 bg-gradient-to-b from-[#0B0D12]/50 via-[#0B0D12]/65 to-[#0B0D12]/50 border-b border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal amount={0.2} className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F59E0B]">
                CREDENTIALS
              </span>
              <span className="w-6 h-[1.5px] bg-[#F59E0B]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Certifications</h2>
          </ScrollReveal>

          <RevealGroup amount="some" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <RevealItem key={cert.id}>
                <article className="h-full rounded-2xl bg-[#141821]/88 backdrop-blur-md border border-white/[0.08] hover:border-[#F59E0B]/45 overflow-hidden flex flex-col justify-between shadow-[0_16px_38px_rgba(0,0,0,0.4)] transition-colors">
                  <div>
                    {/* WebP Certificate Thumbnail */}
                    <button
                      type="button"
                      onClick={(e) => handleOpenCert(cert, e.currentTarget)}
                      aria-label={`Preview ${cert.title}`}
                      className="block w-full bg-[#0B0D12] border-b border-white/[0.07] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer group"
                    >
                      <img
                        src={cert.thumbUrl}
                        alt={cert.alt}
                        width={cert.thumbWidth}
                        height={cert.thumbHeight}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-44 object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#F59E0B]">
                          <Award className="w-3.5 h-3.5" />
                          <span>{cert.issuer}</span>
                        </span>
                        <span className="text-slate-400">{cert.dateLabel}</span>
                      </div>

                      <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                        {cert.title}
                      </h3>

                      {cert.issuedLabel && (
                        <p className="text-xs text-slate-400">{cert.issuedLabel}</p>
                      )}

                      {cert.verifyNote && (
                        <p className="text-[11px] leading-relaxed text-slate-400 break-words">
                          {cert.verifyNote}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Two Buttons: View Certificate & Verify */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => handleOpenCert(cert, e.currentTarget)}
                      aria-label={`View Certificate for ${cert.title}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-full amber-btn-gradient text-[#0B0D12] text-[11px] font-extrabold uppercase tracking-[0.1em] hover:shadow-[0_0_20px_rgba(245,158,11,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} credential`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#0B0D12] border border-white/15 hover:border-[#F59E0B]/60 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-100 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Optional All Certificates (Drive) Link */}
          <ScrollReveal delay={0.1} amount={0.2} className="mt-8 text-center">
            <a
              href={CERTIFICATES_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open all certificates folder on Google Drive"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-[#141821]/80 border border-white/10 hover:border-[#F59E0B]/50 text-xs font-semibold text-slate-300 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>All certificates (Drive)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </ScrollReveal>
        </div>
      </section>

      {hasLoadedLightbox && (
        <Suspense fallback={null}>
          <CertificateLightbox
            certificate={selectedCert}
            onClose={() => setSelectedCert(null)}
            returnFocusRef={returnFocusRef}
          />
        </Suspense>
      )}
    </>
  );
}
