import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { Project } from '../../data/portfolioData';
import { GithubIcon } from '../ui/Icons';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-surface-200/95 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between pb-5 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-0.5 text-xs font-mono text-gold-300">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-cyber-cyan/40 bg-cyber-cyan/10 px-3 py-0.5 text-xs font-mono text-cyber-cyan">
                    {project.status}
                  </span>
                  {project.year && (
                    <span className="font-mono text-xs text-slate-400">
                      {project.year}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm text-gold-400">
                  {project.subtitle}
                </p>
              </div>

              <button
                onClick={onClose}
                className="rounded-xl border border-white/10 bg-surface-100 p-2 text-slate-400 hover:border-white/30 hover:bg-surface-50 hover:text-white transition-all shrink-0 ml-4"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="mt-6 space-y-6">
              {/* Overview */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                  <span>Project Overview</span>
                </h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-200">
                  {project.description}
                </p>
              </div>

              {/* Technologies Applied */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Cpu className="h-3.5 w-3.5 text-cyber-cyan" />
                  <span>Tech Stack & APIs</span>
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-surface-100 px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features Breakdown */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
                  <span>Key Features & Engineering Highlights</span>
                </h4>
                <div className="mt-3 space-y-2.5">
                  {project.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-surface-300/60 p-3.5 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Metrics Telemetry */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {project.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-surface-100 p-3 text-center"
                    >
                      <span className="font-mono text-[10px] text-slate-400 block uppercase">
                        {m.label}
                      </span>
                      <span className="font-mono text-sm font-bold text-gold-300 mt-0.5 block">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Impact */}
              <div className="rounded-xl border border-gold-500/30 bg-gold-500/10 p-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                  Real-World Impact
                </span>
                <p className="mt-1 text-xs sm:text-sm text-slate-200">
                  {project.impact}
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/10">
              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 shadow-glow-gold hover:brightness-110 transition-all"
                  >
                    <span>Launch Live System</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface-100 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-white/30 hover:bg-surface-50 transition-all"
                  >
                    <GithubIcon className="h-4 w-4 text-slate-300" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="rounded-xl px-4 py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
              >
                Close Modal [ESC]
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
