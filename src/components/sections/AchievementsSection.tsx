import React from 'react';
import {
  Sparkles,
  ExternalLink,
  Code2,
  Award,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../../data/portfolioData';
import { GlowCard } from '../ui/GlowCard';

export const AchievementsSection: React.FC = () => {
  const achievements = portfolioData.achievements;

  const triggerConfetti = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x, y },
      colors: ['#f59e0b', '#38bdf8', '#10b981', '#ffffff', '#a855f7'],
      disableForReducedMotion: true,
    });
  };

  const getAchievementIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code2 className="h-6 w-6" />;
      case 'TrendingUp':
        return <TrendingUp className="h-6 w-6" />;
      case 'Sparkles':
        return <Sparkles className="h-6 w-6" />;
      default:
        return <Award className="h-6 w-6" />;
    }
  };

  return (
    <section id="achievements" className="relative py-20 lg:py-28 bg-surface-400/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>07 // HONORS & ACHIEVEMENTS</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Honors & <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">Key Milestones</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Validated achievements across competitive algorithmic programming, national hackathons, public service engineering, and academic excellence.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach) => (
            <div key={ach.id} onClick={triggerConfetti} className="cursor-pointer">
              <GlowCard
                glowColor={
                  ach.id === 'leetcode-cp'
                    ? 'gold'
                    : ach.id === 'sih-2026'
                    ? 'emerald'
                    : ach.id === 'annseva-initiative'
                    ? 'cyan'
                    : 'purple'
                }
                className="h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                        ach.id === 'leetcode-cp'
                          ? 'bg-gold-500/15 border-gold-500/30 text-gold-400'
                          : ach.id === 'sih-2026'
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                          : ach.id === 'annseva-initiative'
                          ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400'
                          : 'bg-purple-500/15 border-purple-500/30 text-purple-400'
                      }`}
                    >
                      {getAchievementIcon(ach.iconName)}
                    </div>

                    <span className="font-display text-base sm:text-lg font-extrabold text-white text-right">
                      {ach.metric}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-base font-bold text-slate-100 group-hover:text-gold-300 transition-colors">
                      {ach.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-gold-400">
                      {ach.organization}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-300">
                      {ach.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  {ach.profileLink ? (
                    <a
                      href={ach.profileLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      <span>{ach.linkText || 'Verify Link'}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-slate-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                      <span>{ach.verifiedTag || 'Verified Record'}</span>
                    </span>
                  )}
                  <span className="text-[10px] font-mono text-slate-500">Tap 🎉</span>
                </div>
              </GlowCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
