import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profileData } from '../data/profile';
import ScrollReveal from './motion/ScrollReveal';

const initialForm = {
  name: '',
  email: '',
  opportunity: 'Software Developer Intern',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${form.opportunity} — ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nOpportunity: ${form.opportunity}\n\nMessage:\n${form.message.trim()}`
    );
    return `mailto:${profileData.personal.email}?subject=${subject}&body=${body}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', text: '' });

    if (!validate()) {
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setStatus({
        type: 'error',
        text: 'You appear to be offline right now. Your message has been preserved — use the Email App link below or try again once connected.',
      });
      return;
    }

    const endpoint = profileData.contact.formEndpoint?.trim();
    if (!endpoint) {
      setStatus({
        type: 'needs_config',
        text: 'Direct browser submission requires a form backend endpoint (such as Formspree or Web3Forms) configured in src/data/profile.js. Your message is validated and ready to send via your email app below.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          opportunity: form.opportunity,
          message: form.message.trim(),
          _subject: `[Portfolio Inquiry] ${form.opportunity} — ${form.name.trim()}`,
          _replyto: form.email.trim(),
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => null);
      const isSuccessFlagFalse =
        result && (result.success === false || result.success === 'false');

      if (!response.ok || isSuccessFlagFalse) {
        const msg =
          typeof result?.message === 'string' && result.message.trim()
            ? result.message.trim()
            : `Submission failed with status ${response.status}`;
        if (/activat/i.test(msg)) {
          setStatus({
            type: 'needs_config',
            text: `One-time activation required: check ${profileData.personal.email} (and Spam) for the FormSubmit confirmation link, click Activate, then click Send Message again.`,
          });
          return;
        }
        throw new Error(msg);
      }

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent directly to my inbox. I will get back to you soon.',
      });
      setForm(initialForm);
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not reach the email delivery service right now. Your message is preserved — send directly using your email client below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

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
      id="contact"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#0B0D12]/40 via-[#0B0D12]/55 to-[#0B0D12]/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Intro & "What I'm Looking For" */}
          <ScrollReveal className="lg:col-span-3 space-y-5" amount={0.2}>
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                  {profileData.contact.eyebrow}
                </span>
                <span className="w-8 h-[1.5px] bg-[#F59E0B]" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {profileData.contact.heading}
              </h2>

              <p className="text-base sm:text-sm leading-relaxed text-slate-300">
                {profileData.contact.description}
              </p>
            </div>

            <div className="rounded-xl bg-[#141821]/80 backdrop-blur-md border border-[#F59E0B]/25 p-4 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F59E0B] flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{profileData.contact.lookingFor.title}</span>
              </p>
              <div className="space-y-1.5 text-xs text-slate-300">
                <p>
                  <span className="font-semibold text-white">Roles: </span>
                  {profileData.contact.lookingFor.roles}
                </p>
                <p>
                  <span className="font-semibold text-white">Location: </span>
                  {profileData.contact.lookingFor.location}
                </p>
                <p>
                  <span className="font-semibold text-white">Availability: </span>
                  {profileData.contact.lookingFor.availability}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Column 2: Middle Contact Form */}
          <ScrollReveal className="lg:col-span-5" amount="some" delay={0.08}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#141821]/88 backdrop-blur-md border border-white/[0.08] p-5 sm:p-6 space-y-4 shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                <div className="sm:col-span-5">
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className={`w-full rounded-xl bg-[#0B0D12] border px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/10 focus:border-[#F59E0B]/70'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div className="sm:col-span-7">
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className={`w-full rounded-xl bg-[#0B0D12] border px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/10 focus:border-[#F59E0B]/70'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-opportunity" className="sr-only">
                  Opportunity Type
                </label>
                <select
                  id="contact-opportunity"
                  name="opportunity"
                  value={form.opportunity}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-[#0B0D12] border border-white/10 focus:border-[#F59E0B]/70 px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm text-slate-200 focus:outline-none transition-colors"
                >
                  <option value="Software Developer Intern">Software Developer Intern</option>
                  <option value="Java Developer Intern">Java Developer Intern</option>
                  <option value="Frontend Developer Intern">Frontend Developer Intern</option>
                  <option value="Web Developer Intern">Web Developer Intern</option>
                  <option value="General Collaboration / Inquiry">
                    General Collaboration / Inquiry
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the internship role or project..."
                  className={`w-full rounded-xl bg-[#0B0D12] border px-3.5 py-2.5 text-base sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? 'border-red-500/70 focus:border-red-400'
                      : 'border-white/10 focus:border-[#F59E0B]/70'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full amber-btn-gradient text-[#0B0D12] text-xs font-extrabold uppercase tracking-[0.13em] shadow-[0_0_24px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141821] disabled:opacity-60 transition-all cursor-pointer"
              >
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`rounded-xl p-3.5 text-xs space-y-2.5 border ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : status.type === 'needs_config'
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                        : 'bg-red-500/10 border-red-500/30 text-red-300'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                    )}
                    <p className="leading-relaxed">{status.text}</p>
                  </div>

                  {(status.type === 'needs_config' || status.type === 'error') && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-bold text-[#F59E0B] hover:text-amber-300 underline underline-offset-4"
                    >
                      <span>Open pre-filled message in Email App</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </form>
          </ScrollReveal>

          {/* Column 3: Right Direct Info Card + GitHub & LinkedIn Links (No phone number) */}
          <ScrollReveal className="lg:col-span-4" amount="some" delay={0.14}>
            <div className="rounded-2xl card-corner-glow backdrop-blur-md border border-white/[0.08] p-5 sm:p-6 space-y-5 shadow-[0_18px_44px_rgba(0,0,0,0.45)]">
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-[#0B0D12] border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#F59E0B]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
                    Email
                  </p>
                  <a
                    href={`mailto:${profileData.personal.email}`}
                    className="text-xs sm:text-[13px] font-medium text-slate-100 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded transition-colors break-words"
                  >
                    {profileData.personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-[#0B0D12] border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#F59E0B]" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
                    Location
                  </p>
                  <p className="text-xs sm:text-[13px] font-medium text-slate-100">
                    {profileData.personal.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-[#0B0D12] border border-white/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#F59E0B]" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
                    Availability
                  </p>
                  <p className="text-xs sm:text-[13px] font-medium text-slate-100">
                    {profileData.personal.availability}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-[#0B0D12] border border-white/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4 text-[#F59E0B]" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
                    Education
                  </p>
                  <p className="text-xs sm:text-[13px] font-medium text-slate-100">
                    {profileData.personal.degreeShort} • SPPU
                  </p>
                </div>
              </div>

              {/* Direct GitHub, LinkedIn & Email Icon Links */}
              <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
                  Profiles
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#0B0D12] border border-white/10 text-xs font-medium text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] transition-colors"
                    >
                      {getSocialIcon(social.id)}
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
