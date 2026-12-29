import React from 'react';
import {
  GraduationCap,
  Sparkles,
  Calendar,
  MapPin,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlowCard } from '../ui/GlowCard';

export const EducationSection: React.FC = () => {
  const edu = portfolioData.education;

  return (
    <section id="education" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>06 // ACADEMIC PROFILE</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Education & <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">Foundations</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-400">
            Formal computer science engineering curriculum with emphasis on rigorous mathematical foundations and algorithmic mastery.
          </p>
        </div>

        {/* Education Card */}
        <div className="mx-auto max-w-4xl">
          <GlowCard glowColor="cyan" className="p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan shrink-0">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="font-sans text-base font-medium text-slate-200 mt-1">
                    {edu.institution}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gold-400" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-cyber-cyan" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SGPA Pill */}
              <div className="flex flex-col items-start md:items-end justify-center rounded-2xl border border-gold-500/40 bg-gold-500/10 p-4 shrink-0">
                <span className="font-mono text-xs uppercase tracking-wider text-gold-300">
                  Current SGPA
                </span>
                <span className="font-display text-3xl font-black text-gold-400">
                  {edu.sgpa} <span className="text-sm font-normal text-slate-400">/ 10.0</span>
                </span>
              </div>
            </div>

            {/* Curriculum Breakdown */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-gold-400" />
                <span>Core Engineering Pillars & Focus Areas</span>
              </h4>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {edu.relevantFocus.map((focus, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-surface-100/70 p-3 text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-cyber-cyan shrink-0" />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
};
