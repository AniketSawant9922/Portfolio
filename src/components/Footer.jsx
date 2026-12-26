import React from 'react';
import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Footer() {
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
    <footer className="bg-[#080A0E]/92 backdrop-blur-md border-t border-white/[0.06] pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/[0.06]">
          {/* Brand Description with Full Name */}
          <div className="space-y-3">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg amber-btn-gradient flex items-center justify-center">
                <span className="text-[#0B0D12] font-extrabold text-sm tracking-tighter">AS</span>
              </span>
              <span className="text-sm font-extrabold tracking-tight text-white">
                {profileData.personal.fullName}
              </span>
            </a>
            <p className="text-xs leading-relaxed text-slate-300">
              Third-year (TE) ENTC engineering student at SPPU, Pune, focused on Core Java, OOP,
              DSA, SQL, HTML, CSS, JavaScript, and Git.
            </p>
          </div>

          {/* Navigation matching Recruiter Order */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-200 mb-3.5">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-1 gap-x-4 text-xs text-slate-400">
              {profileData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] py-1 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F59E0B] rounded transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Tech Stack */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-200 mb-3.5">
              Core Technologies
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Core Java &amp; OOP</li>
              <li>Data Structures &amp; Algorithms</li>
              <li>HTML5, CSS3 &amp; JavaScript</li>
              <li>SQL &amp; Git Version Control</li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-200 mb-3.5">
              Connect
            </h3>
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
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
                  className="w-11 h-11 rounded-lg bg-[#141821] border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
                >
                  {getSocialIcon(social.id)}
                </a>
              ))}

              {activeCodingProfiles.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.label} profile`}
                  title={profile.label}
                  className="w-11 h-11 rounded-lg bg-[#141821] border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="text-xs text-slate-300">
              <a
                href={`mailto:${profileData.personal.email}`}
                className="hover:text-[#F59E0B] transition-colors"
              >
                {profileData.personal.email}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>&copy; {new Date().getFullYear()} {profileData.personal.fullName}. All rights reserved.</p>
          <p>Pune, Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
}
