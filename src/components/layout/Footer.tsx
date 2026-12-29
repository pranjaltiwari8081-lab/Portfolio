import React from 'react';
import {
  Terminal,
  ArrowUp,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'AI Models', href: '#ai-playground' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-background-secondary pt-16 pb-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gold-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-white/[0.08]">
          {/* Brand & Persona */}
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-400">
                <Terminal className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold text-white tracking-wider">
                PRANJAL TIWARI
              </span>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              AI/ML Engineer and B.Tech Computer Science student specializing in Machine Learning, Deep Learning, and Generative AI. Aligned with Pranjal Tiwari's resume.
            </p>

            {/* Telemetry pill */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-300 px-3 py-1 text-[11px] font-mono text-slate-400">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Telemetry: Operational</span>
              <span className="text-slate-600">•</span>
              <span className="text-gold-300">AKGEC CSE '28</span>
            </div>
          </div>

          {/* Quick Sitemap */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-mono text-slate-400 hover:text-gold-300 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-surface-200/80 px-4 py-2.5 text-xs font-mono text-slate-300 hover:border-gold-500/40 hover:text-gold-300 transition-all self-start md:self-auto"
            title="Return to top"
          >
            <span>Back to Summit</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom copyright and legal */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Pranjal Tiwari. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={portfolioData.personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href={portfolioData.personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={portfolioData.personal.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
