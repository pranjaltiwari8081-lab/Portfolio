import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Sparkles,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons';
import { GlowCard } from '../ui/GlowCard';
import { useToast } from '../ui/Toast';

export const ContactSection: React.FC = () => {
  const { showToast } = useToast();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [sentConfirmation, setSentConfirmation] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const emailAddress = portfolioData.personal.email;
  const whatsappNumber = `91${portfolioData.personal.phone}`;

  const quickTemplates = [
    {
      label: 'AI/ML Internship / Role',
      subject: 'AI/ML Opportunity for Pranjal Tiwari',
      message: 'Hi Pranjal,\n\nI reviewed your portfolio and resume and would love to discuss an AI/ML opportunity with you. Let me know a good time to connect!\n',
    },
    {
      label: 'Project Collaboration',
      subject: 'Project Collaboration Idea',
      message: 'Hi Pranjal,\n\nI liked your ML and Generative AI projects and would love to collaborate on a project together.\n',
    },
    {
      label: 'Quick Hello',
      subject: 'Connecting via Portfolio',
      message: 'Hi Pranjal,\n\nGreat portfolio! Reaching out to connect and talk about machine learning and software engineering.\n',
    },
  ];

  const getComposedText = () => {
    const subjectText = formState.subject.trim() || `Message from ${formState.name || 'Portfolio Visitor'}`;
    const bodyText = `Name: ${formState.name || '-'}\nEmail: ${formState.email || '-'}\n\n${formState.message.trim()}`;
    return { subjectText, bodyText };
  };

  const getGmailUrl = () => {
    const { subjectText, bodyText } = getComposedText();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  };

  const getMailtoUrl = () => {
    const { subjectText, bodyText } = getComposedText();
    return `mailto:${emailAddress}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  };

  const getWhatsAppUrl = () => {
    const { subjectText, bodyText } = getComposedText();
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`${subjectText}\n\n${bodyText}`)}`;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    showToast('Email address copied!', 'success');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(portfolioData.personal.phone);
    setCopiedPhone(true);
    showToast('Phone number copied!', 'success');
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyFullMessage = () => {
    const { subjectText, bodyText } = getComposedText();
    navigator.clipboard.writeText(`To: ${emailAddress}\nSubject: ${subjectText}\n\n${bodyText}`);
    setCopiedMessage(true);
    showToast('Ready-to-send message copied to clipboard!', 'success');
    setTimeout(() => setCopiedMessage(false), 2200);
  };

  const handleSendViaGmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      showToast('Please enter your name, email, and message first.', 'warning');
      return;
    }
    window.open(getGmailUrl(), '_blank', 'noopener,noreferrer');
    setSentConfirmation(true);
    showToast('Opened Gmail compose with your message pre-filled!', 'success');
  };

  const handleSendViaMailApp = () => {
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      showToast('Please enter your name, email, and message first.', 'warning');
      return;
    }
    window.location.href = getMailtoUrl();
    setSentConfirmation(true);
    showToast('Opening your default email app...', 'info');
  };

  const handleSendViaWhatsApp = () => {
    if (!formState.message.trim()) {
      showToast('Please write a message first.', 'warning');
      return;
    }
    window.open(getWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    setSentConfirmation(true);
    showToast('Opening WhatsApp chat with your message!', 'success');
  };

  const handleReset = () => {
    setFormState({ name: '', email: '', subject: '', message: '' });
    setSentConfirmation(false);
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>09 // INITIATE TRANSMISSION</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Let&apos;s <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Easy one-click contact via Gmail, Email App, WhatsApp, Phone, or Copy Message — open for AI/ML roles, internships, and collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Direct Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <GlowCard glowColor="gold" tilt={false} className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-gold-400" />
                  <span>Direct Contact</span>
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-400">
                  Reach out directly using any option below.
                </p>

                <div className="mt-6 space-y-3.5">
                  {/* Email Row */}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-surface-100/85 p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-500/15 text-gold-400 shrink-0">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">
                          Email (Click for Gmail)
                        </span>
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-semibold text-slate-100 hover:text-gold-300 transition-colors truncate block"
                        >
                          {emailAddress}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-all shrink-0"
                      title="Copy Email"
                      aria-label="Copy Email"
                    >
                      {copiedEmail ? <Check className="h-4 w-4 text-gold-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* Phone Row */}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-surface-100/85 p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyber-cyan/15 text-cyber-cyan shrink-0">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">
                          Phone / Direct Call
                        </span>
                        <a
                          href={portfolioData.personal.links.phoneLink}
                          className="font-mono text-xs font-semibold text-slate-100 hover:text-cyber-cyan transition-colors"
                        >
                          {portfolioData.personal.phoneFormatted}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-all shrink-0"
                      title="Copy Phone"
                      aria-label="Copy Phone"
                    >
                      {copiedPhone ? <Check className="h-4 w-4 text-cyber-cyan" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* WhatsApp Quick Link */}
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Pranjal, I saw your AI/ML portfolio and would like to connect!')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 transition-all hover:border-emerald-400 hover:bg-emerald-500/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-emerald-300 block">
                          WhatsApp Chat
                        </span>
                        <span className="font-mono text-xs font-semibold text-white">
                          Chat directly on WhatsApp
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-emerald-300 shrink-0" />
                  </a>

                  {/* Location Row */}
                  <div className="flex items-center gap-3 rounded-xl border border-white/12 bg-surface-100/85 p-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyber-indigo/15 text-cyber-indigo shrink-0">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">
                        Location
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-100">
                        {portfolioData.personal.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profiles Row */}
              <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-3 gap-2">
                <a
                  href={portfolioData.personal.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-surface-100/75 text-xs font-mono text-slate-200 hover:border-white/35 hover:text-white transition-all"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={portfolioData.personal.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-surface-100/75 text-xs font-mono text-slate-200 hover:border-blue-500/45 hover:text-blue-300 transition-all"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={portfolioData.personal.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-surface-100/75 text-xs font-mono text-slate-200 hover:border-amber-500/45 hover:text-amber-300 transition-all"
                >
                  <LeetCodeIcon className="h-3.5 w-3.5 text-amber-400" />
                  <span>LeetCode</span>
                </a>
              </div>
            </GlowCard>
          </div>

          {/* Interactive Message Composer (7 cols) */}
          <div className="lg:col-span-7">
            <GlowCard glowColor="cyan" tilt={false} className="h-full p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400">
                    Fill the form (or pick a quick template) and send in one click via Gmail, Email App, or WhatsApp.
                  </p>
                </div>
                {sentConfirmation && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-surface-100 px-3 py-1.5 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {/* Quick Message Templates */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-[11px] font-mono text-slate-400 self-center mr-1">
                  Quick fill:
                </span>
                {quickTemplates.map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() => {
                      setFormState((prev) => ({
                        ...prev,
                        subject: tpl.subject,
                        message: tpl.message,
                      }));
                      showToast(`Template applied: ${tpl.label}`, 'info');
                    }}
                    className="rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 px-3 py-1 text-[11px] font-mono text-cyan-200 hover:bg-cyber-cyan/20 hover:border-cyber-cyan/60 transition-colors"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              {sentConfirmation && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs sm:text-sm text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Message prepared for <strong>{emailAddress}</strong>. If your app or tab didn&apos;t open, use <strong>Copy Message</strong> below and paste it into any email app.
                  </span>
                </div>
              )}

              <form onSubmit={handleSendViaGmail} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-slate-200 mb-1.5 uppercase tracking-wider">
                      Your Name <span className="text-gold-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full min-h-[44px] rounded-xl border border-white/15 bg-surface-300/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-slate-200 mb-1.5 uppercase tracking-wider">
                      Your Email <span className="text-gold-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full min-h-[44px] rounded-xl border border-white/15 bg-surface-300/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-200 mb-1.5 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. AI/ML Engineer Role / Collaboration"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-white/15 bg-surface-300/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-slate-200 mb-1.5 uppercase tracking-wider">
                    Message <span className="text-gold-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Write your message here..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-surface-300/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all resize-none"
                  />
                </div>

                {/* Primary Working Send Action */}
                <button
                  type="submit"
                  className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow-gold hover:brightness-110 transition-all"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via Gmail (Web)</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </button>

                {/* Alternative Guaranteed-Working Delivery Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleSendViaMailApp}
                    className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-surface-100 px-3 py-2 text-xs font-medium text-slate-100 hover:border-gold-400/50 hover:text-gold-300 transition-all"
                  >
                    <Mail className="h-3.5 w-3.5 text-gold-400" />
                    <span>Open Email App</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendViaWhatsApp}
                    className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-200 hover:border-emerald-400 hover:bg-emerald-500/20 transition-all"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Send on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyFullMessage}
                    className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-cyber-cyan/35 bg-cyber-cyan/10 px-3 py-2 text-xs font-medium text-cyan-200 hover:border-cyber-cyan hover:bg-cyber-cyan/20 transition-all"
                  >
                    {copiedMessage ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-cyber-cyan" />
                    )}
                    <span>{copiedMessage ? 'Copied!' : 'Copy Message'}</span>
                  </button>
                </div>
              </form>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
};
