import React from 'react';
import {
  Sparkles,
  CheckCircle2,
  BrainCircuit,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlowCard } from '../ui/GlowCard';

export const ExperienceSection: React.FC = () => {
  const experiences = portfolioData.experience;

  return (
    <section id="experience" className="relative py-20 lg:py-28 bg-surface-400/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>05 // INDUSTRY & LAB EXPERIENCE</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Practical <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">AI/ML Engineering</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Active role developing production machine learning pipelines, dataset feature engineering, model evaluation, and Python REST inference APIs.
          </p>
        </div>

        {/* Experience Timeline Card */}
        <div className="relative mx-auto max-w-4xl">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <GlowCard
                  glowColor="gold"
                  className="p-6 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/15 border border-gold-500/30 text-gold-400 shrink-0">
                        <BrainCircuit className="h-7 w-7" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="font-display text-2xl font-bold text-white">
                            {exp.role}
                          </h3>
                          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                            {exp.badge || 'Active Role'}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="font-mono text-sm font-semibold text-gold-400">
                            {exp.organization}
                          </span>
                          <span className="text-slate-500">•</span>
                          <span className="text-xs font-mono text-cyan-400 font-medium">
                            {exp.period || '2024 – Present'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities & Achievements */}
                  <div className="mt-6 space-y-3.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-400 block mb-2">
                      Key Technical Responsibilities & Impact
                    </span>
                    {exp.description.map((desc, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200 leading-relaxed rounded-xl border border-white/[0.04] bg-surface-300/40 p-3">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{desc}</span>
                      </div>
                    ))}
                  </div>

                  {/* Core Stack */}
                  <div className="mt-6 pt-5 border-t border-white/[0.08]">
                    <span className="font-mono text-xs text-slate-400 block mb-2.5">
                      Verified Technical Tooling Applied:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-surface-300 px-3 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
