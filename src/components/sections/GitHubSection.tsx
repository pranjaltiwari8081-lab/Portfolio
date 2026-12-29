import React from 'react';
import {
  Sparkles,
  ExternalLink,
  GitBranch,
  ArrowUpRight,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GithubIcon } from '../ui/Icons';
import { GlowCard } from '../ui/GlowCard';

export const GitHubSection: React.FC = () => {
  const gh = portfolioData.githubActivity;

  return (
    <section id="github" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>08 // OPEN SOURCE & REPOSITORIES</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Developer <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">Ecosystem</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-400">
            Transparent code repositories, algorithmic repositories, and real-world system implementations.
          </p>
        </div>

        {/* GitHub Spotlight Box */}
        <div className="mx-auto max-w-5xl">
          <GlowCard glowColor="gold" className="p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-white">
                  <GithubIcon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                    <span>@{gh.username}</span>
                  </h3>
                  <p className="font-mono text-xs text-gold-400 mt-0.5">
                    {gh.headline}
                  </p>
                </div>
              </div>

              <a
                href={gh.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-glow-gold hover:brightness-110 transition-all self-start sm:self-center"
              >
                <span>Visit GitHub Profile</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Repositories Matrix */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {gh.repositories.map((repo, i) => (
                <a
                  key={i}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-white/[0.08] bg-surface-100/70 p-4 transition-all hover:border-gold-500/40 hover:bg-surface-50 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-200 group-hover:text-gold-300 transition-colors">
                        <GitBranch className="h-3.5 w-3.5 text-gold-400" />
                        <span className="truncate">{repo.name}</span>
                      </div>
                      <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-gold-300" />
                    </div>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono">
                    <span className="text-cyber-cyan">{repo.language}</span>
                    <span className="rounded bg-white/5 px-2 py-0.5 text-gold-300/90 border border-white/5">
                      {repo.stars}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
};
