import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Maximize2,
  Cpu,
  Brain,
  Globe,
  Zap,
} from 'lucide-react';
import { portfolioData, Project } from '../../data/portfolioData';
import { GithubIcon } from '../ui/Icons';
import { GlowCard } from '../ui/GlowCard';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Machine Learning' | 'Deep Learning' | 'Generative AI' | 'Full-Stack Web'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = portfolioData.projects;

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Machine Learning':
        return <Brain className="h-3.5 w-3.5 text-emerald-400" />;
      case 'Deep Learning':
        return <Cpu className="h-3.5 w-3.5 text-amber-400" />;
      case 'Generative AI':
        return <Zap className="h-3.5 w-3.5 text-purple-400" />;
      default:
        return <Globe className="h-3.5 w-3.5 text-cyan-400" />;
    }
  };

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>04 // RESUME PROJECTS</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            End-to-End <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">AI/ML & Production Systems</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            All 7 projects from Pranjal&apos;s resume: ANNSEVA, KrishMitra (SIH 2026), Agricultural Price Prediction (49,999 records), Fruit Classification CNN, AI Chatbot (2024), Loan Prediction System, and AI/ML Portfolio Website.
          </p>

          {/* Filter Tabs — Clean wrap & touch-friendly */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/12 bg-surface-200/85 p-1.5 backdrop-blur-md">
            {(['All', 'Machine Learning', 'Deep Learning', 'Generative AI', 'Full-Stack Web'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[38px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent'
                }`}
              >
                {filter}
                <span className="ml-1.5 font-mono text-[10px] opacity-75">
                  ({filter === 'All' ? projects.length : projects.filter((p) => p.category === filter).length})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid — Balanced across phone, tablet & desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className={
                  activeFilter === 'All' && index === 0
                    ? 'lg:col-span-2'
                    : filteredProjects.length === 1
                    ? 'lg:col-span-2'
                    : 'col-span-1'
                }
              >
                <GlowCard
                  glowColor={
                    project.category === 'Machine Learning'
                      ? 'emerald'
                      : project.category === 'Deep Learning'
                      ? 'gold'
                      : project.category === 'Generative AI'
                      ? 'purple'
                      : 'cyan'
                  }
                  className="h-full flex flex-col justify-between"
                >
                  <div>
                    {/* Card Top Meta */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-surface-300 px-2.5 py-0.5 text-xs font-mono text-slate-200">
                          {getCategoryIcon(project.category)}
                          <span>{project.category}</span>
                        </span>
                        <span className="rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 px-2.5 py-0.5 text-xs font-mono text-cyber-cyan">
                          {project.status}
                        </span>
                        {project.year && (
                          <span className="text-[11px] font-mono text-slate-400">
                            {project.year}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleOpenModal(project)}
                        className="flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-gold-300 transition-colors p-1"
                        title="View Full Technical Architecture"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Title and Subtitle */}
                    <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white group-hover:text-gold-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-gold-400/90 line-clamp-1">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Metrics Banner */}
                    {project.metrics && (
                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {project.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg border border-white/[0.06] bg-surface-300/80 p-2 text-center"
                          >
                            <span className="font-mono text-[10px] text-slate-400 block truncate">
                              {m.label}
                            </span>
                            <span className="font-mono text-xs font-bold text-white">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Bullet Highlights */}
                    <div className="mt-4 space-y-2">
                      {project.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <CheckCircle2 className="h-3.5 w-3.5 text-gold-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom: Tech Stack and Action Buttons */}
                  <div className="mt-6 pt-5 border-t border-white/[0.08]">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-surface-300 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 px-4 py-2 text-xs font-semibold text-slate-950 shadow-glow-gold hover:brightness-110 transition-all"
                          >
                            <span>Live System</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}

                        <button
                          onClick={() => handleOpenModal(project)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-surface-100 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-gold-500/40 hover:text-gold-300 transition-all"
                        >
                          <span>Deep Dive</span>
                        </button>
                      </div>

                      <a
                        href={project.githubUrl || portfolioData.personal.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
