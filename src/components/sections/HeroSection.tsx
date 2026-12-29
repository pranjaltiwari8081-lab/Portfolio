import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Mail,
  ExternalLink,
  Sparkles,
  ChevronDown,
  Copy,
  Check,
  BrainCircuit,
  Phone,
  Award,
  Code2,
  MapPin,
  Briefcase,
  MessageSquare,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons';
import { useToast } from '../ui/Toast';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResumeModal }) => {
  const { showToast } = useToast();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [typedTitleIndex, setTypedTitleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const specializations = [
    'Machine Learning Pipelines (Scikit-Learn & XGBoost)',
    'Deep Learning & Vision (TensorFlow / Keras / CNN)',
    'Generative AI & Agentic AI (LLMs, RAG, LangChain)',
    'FastAPI REST Endpoints & Model Inference',
    'Algorithmic Problem Solving (400+ LeetCode)',
    'KrishMitra (SIH 2026) & ANNSEVA Live App',
  ];

  const techMarquee = [
    'Python',
    'SQL',
    'C++',
    'Scikit-Learn',
    'XGBoost',
    'TensorFlow',
    'Keras',
    'CNN',
    'OpenCV',
    'LLMs',
    'RAG',
    'LangChain',
    'FAISS',
    'Ollama',
    'Hugging Face',
    'Embeddings',
    'Prompt Engineering',
    'Transformers',
    'Gemini API',
    'FastAPI',
    'REST APIs',
    'Pandas',
    'NumPy',
    'Power BI',
    'React',
    'Node.js',
    'MongoDB',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedTitleIndex((prev) => (prev + 1) % specializations.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [specializations.length]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    showToast('Email copied: pranjal2410217@akgec.ac.in', 'success');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[92vh] w-full flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28 lg:pt-32 lg:pb-16"
    >
      {/* Subtle Ambient Animated Gradient Orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-gold-500/[0.06] blur-[120px] animate-orb-slow" />
      <div className="pointer-events-none absolute top-1/3 right-1/6 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-cyber-cyan/[0.06] blur-[120px] animate-orb-reverse" />

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Clean, Unobstructed Interactive Profile Card (Right on Desktop, Top on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="w-full max-w-[360px] overflow-hidden rounded-3xl border border-white/15 bg-surface-200/95 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
              {/* Unobstructed Portrait Photo — Zero badges covering face or frame */}
              <div className="relative aspect-[4/4] w-full overflow-hidden bg-surface-300">
                <img
                  src="/pranjal-profile.jpg"
                  alt="Pranjal Tiwari — AI/ML Engineer"
                  className="h-full w-full object-cover object-[50%_12%]"
                  loading="eager"
                />
                {/* Very subtle edge vignette at very bottom only for clean seam into card footer */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-surface-200 to-transparent" />
              </div>

              {/* Clean Structured Info Panel Below Photo */}
              <div className="p-5 space-y-4">
                {/* Identity Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-xl font-bold text-white leading-tight">
                      Pranjal Tiwari
                    </h2>
                    <button
                      type="button"
                      onClick={() => scrollToSection('experience')}
                      className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-gold-300 hover:text-gold-200 transition-colors"
                      title="Jump to Experience"
                    >
                      <Briefcase className="h-3.5 w-3.5 shrink-0" />
                      <span>AI/ML Engineer @ BRLCoe</span>
                    </button>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-cyber-cyan shrink-0" />
                      <span>Ghaziabad, UP • AKGEC CSE &apos;28</span>
                    </p>
                  </div>

                  {/* Clear Status Indicator */}
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-mono font-medium text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Open</span>
                  </span>
                </div>

                {/* Clickable Milestone Grid — Zero Overlap, Real Links */}
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={portfolioData.personal.links.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 transition-all hover:border-amber-400 hover:bg-amber-500/20"
                    title="Open LeetCode Profile"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                      <Code2 className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-white leading-tight">
                        400+
                      </div>
                      <div className="font-mono text-[10px] text-amber-200 truncate">
                        LeetCode DSA
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection('achievements')}
                    className="group flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-left transition-all hover:border-emerald-400 hover:bg-emerald-500/20"
                    title="View SIH 2026 Achievement"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                      <Award className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-white leading-tight">
                        SIH 2026
                      </div>
                      <div className="font-mono text-[10px] text-emerald-200 truncate">
                        PS 33 Qualified
                      </div>
                    </div>
                  </button>
                </div>

                {/* Working Quick-Action Buttons */}
                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 px-2.5 py-2 text-xs font-semibold text-slate-950 transition-all hover:brightness-110"
                    title="Send a Message"
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                    <span>Message</span>
                  </button>

                  <a
                    href={portfolioData.personal.links.phoneLink}
                    className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-surface-100 px-2.5 py-2 text-xs font-medium text-slate-100 transition-all hover:border-emerald-400/50 hover:text-emerald-300"
                    title={`Call ${portfolioData.personal.phoneFormatted}`}
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span>Call</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResumeModal}
                    className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-surface-100 px-2.5 py-2 text-xs font-medium text-slate-100 transition-all hover:border-gold-400/50 hover:text-gold-300"
                    title="View & Download Resume"
                  >
                    <FileText className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                    <span>Resume</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Column (Left on Desktop, Below Card on Mobile) */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            {/* Simple Clear Intro Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 rounded-full border border-gold-500/30 bg-surface-100/90 px-4 py-1.5 backdrop-blur-xl"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              <span className="text-xs font-mono text-gold-200">
                B.Tech CSE &apos;28 • SGPA: 8.5 • Open for AI/ML Opportunities
              </span>
            </motion.div>

            {/* Main Name Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.06]"
            >
              <span className="text-white">PRANJAL </span>
              <span className="gradient-shimmer-text bg-gradient-to-r from-gold-200 via-amber-400 to-gold-500 bg-clip-text text-transparent">
                TIWARI
              </span>
            </motion.h1>

            {/* Verified Role & Cycling Specialization */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-3.5 flex flex-col items-center lg:items-start gap-2.5"
            >
              <p className="font-mono text-xs sm:text-sm md:text-base font-semibold tracking-wide text-slate-100">
                {portfolioData.personal.role}
              </p>
              <div className="min-h-[34px] max-w-full overflow-hidden flex items-center rounded-full border border-white/10 bg-surface-200/85 px-3.5 py-1 backdrop-blur-md">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={typedTitleIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="font-sans text-xs sm:text-sm font-medium text-cyber-cyan tracking-wide flex items-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyber-cyan shrink-0" />
                    <span className="truncate">{specializations[typedTitleIndex]}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Easy-to-Read Intro Summary */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200"
            >
              {portfolioData.personal.summary}
            </motion.p>

            {/* Clear Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow-gold transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#ai-playground"
                className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-3 text-sm font-medium text-emerald-200 backdrop-blur-xl transition-all duration-300 hover:bg-emerald-500/25 hover:border-emerald-400"
              >
                <BrainCircuit className="h-4 w-4 text-emerald-400" />
                <span>Try AI Demo</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/15 bg-surface-100/90 px-5 py-3 text-sm font-medium text-slate-100 backdrop-blur-xl transition-all duration-300 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/10 hover:text-cyber-cyan"
              >
                <Mail className="h-4 w-4 text-cyber-cyan" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Direct Profile & Copy Email Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              <a
                href={portfolioData.personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[40px] items-center gap-2 rounded-xl border border-white/12 bg-surface-200/90 px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-white/35 hover:text-white"
              >
                <GithubIcon className="h-4 w-4 text-slate-300 group-hover:text-white" />
                <span className="font-mono">GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-50 group-hover:opacity-100" />
              </a>

              <a
                href={portfolioData.personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[40px] items-center gap-2 rounded-xl border border-white/12 bg-surface-200/90 px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-blue-500/45 hover:text-blue-300"
              >
                <LinkedinIcon className="h-4 w-4 text-blue-400" />
                <span className="font-mono">LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-50 group-hover:opacity-100" />
              </a>

              <a
                href={portfolioData.personal.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[40px] items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/15 px-3.5 py-2 text-xs font-medium text-amber-200 transition-all hover:border-amber-400 hover:bg-amber-500/25"
              >
                <LeetCodeIcon className="h-4 w-4 text-amber-400" />
                <span className="font-mono font-semibold">LeetCode</span>
                <ExternalLink className="h-3 w-3 opacity-50 group-hover:opacity-100" />
              </a>

              <div className="flex min-h-[40px] items-center rounded-xl border border-white/12 bg-surface-200/90 px-1">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolioData.personal.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-200 hover:text-gold-300 transition-colors"
                  title="Send Email via Gmail"
                >
                  <Mail className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                  <span className="font-mono truncate max-w-[175px] sm:max-w-none">
                    {portfolioData.personal.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-all"
                  title="Copy Email"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-gold-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Continuous Tech Stack Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="relative mt-12 overflow-hidden rounded-full border border-white/10 bg-surface-300/75 py-2.5 backdrop-blur-md"
        >
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="marquee-track gap-6 px-3">
            {[...techMarquee, ...techMarquee].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="flex items-center gap-2 font-mono text-xs text-slate-200 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold-400/80" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Bottom scroll down hint */}
        <div className="mt-8 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-gold-400 transition-colors"
            aria-label="Scroll to About section"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">
              Explore Portfolio
            </span>
            <ChevronDown className="h-4 w-4 animate-bounce text-slate-400" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
