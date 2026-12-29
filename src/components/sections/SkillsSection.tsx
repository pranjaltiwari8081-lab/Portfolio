import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Brain,
  Globe,
  Cpu,
  Wrench,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Award,
  Search,
  Share2,
  Layers,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlowCard } from '../ui/GlowCard';
import { SkillsConstellationGraph } from '../canvas/SkillsConstellationGraph';

export const SkillsSection: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'matrix' | 'graph'>('matrix');

  const categories = portfolioData.skillCategories;

  // Selected skill telemetry state
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    description: string;
    category: string;
    proficiency?: number;
    usedInProjects?: string[];
  }>({
    name: categories[0].skills[0].name,
    description: categories[0].skills[0].description,
    category: categories[0].category,
    proficiency: categories[0].skills[0].proficiency || 95,
    usedInProjects: categories[0].skills[0].usedInProjects,
  });

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="h-4 w-4" />;
      case 'Brain':
        return <Brain className="h-4 w-4" />;
      case 'Cpu':
        return <Cpu className="h-4 w-4" />;
      case 'Globe':
        return <Globe className="h-4 w-4" />;
      case 'Wrench':
        return <Wrench className="h-4 w-4" />;
      case 'TrendingUp':
        return <TrendingUp className="h-4 w-4" />;
      case 'Award':
        return <Award className="h-4 w-4" />;
      case 'Sparkles':
        return <Sparkles className="h-4 w-4" />;
      default:
        return <Zap className="h-4 w-4" />;
    }
  };

  const currentCategory = categories[activeCategoryIndex];

  // Filter skills based on search query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase();
    const matches: { skill: (typeof categories)[0]['skills'][0]; category: string }[] = [];

    categories.forEach((cat) => {
      cat.skills.forEach((sk) => {
        if (
          sk.name.toLowerCase().includes(query) ||
          sk.description.toLowerCase().includes(query) ||
          (sk.usedInProjects && sk.usedInProjects.some((p) => p.toLowerCase().includes(query)))
        ) {
          matches.push({ skill: sk, category: cat.category });
        }
      });
    });
    return matches;
  }, [searchQuery, categories]);

  const handleSelectFromGraph = (skillName: string, categoryName: string) => {
    const cat = categories.find((c) => c.category === categoryName);
    const sk = cat?.skills.find((s) => s.name === skillName);
    if (sk) {
      setSelectedSkill({
        name: sk.name,
        description: sk.description,
        category: categoryName,
        proficiency: sk.proficiency || 88,
        usedInProjects: sk.usedInProjects,
      });
    }
  };

  return (
    <section id="skills" className="relative py-20 lg:py-28 bg-surface-400/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>02 // SKILLS REPRESENTATION & EXPLORER</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Engineering & <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">AI Skills Ecosystem</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Every technical skill from the resume: Programming, Machine Learning, Deep Learning, Generative AI (LLMs, RAG, Embeddings), Data Analysis, Backend & Tools, and Core CS.
          </p>

          {/* View Mode Switch & Search Filter Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full max-w-2xl justify-center">
            {/* View Mode Toggle */}
            <div className="flex items-center rounded-xl border border-white/10 bg-surface-200/80 p-1 backdrop-blur-md">
              <button
                onClick={() => setViewMode('matrix')}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-mono font-medium transition-all ${
                  viewMode === 'matrix'
                    ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Domain Matrix</span>
              </button>
              <button
                onClick={() => setViewMode('graph')}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-mono font-medium transition-all ${
                  viewMode === 'graph'
                    ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Neural Constellation</span>
              </button>
            </div>

            {/* Instant Search Bar */}
            <div className="relative flex-1 w-full sm:w-auto">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search skills (e.g. XGBoost, RAG, CNN, Power BI, FastAPI)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-surface-200/80 pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all backdrop-blur-md"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* View Mode 1: Dynamic Constellation Graph */}
        {viewMode === 'graph' ? (
          <div className="mb-10">
            <SkillsConstellationGraph
              onSelectSkill={handleSelectFromGraph}
              selectedSkillName={selectedSkill.name}
            />
          </div>
        ) : null}

        {/* Category Tabs (Shown in Matrix View when not searching) */}
        {!searchQuery && (
          <div className="mb-10 overflow-x-auto pb-2 -mx-2 px-2">
            <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 sm:gap-2.5 w-max sm:w-auto mx-auto">
            {categories.map((cat, idx) => {
              const isActive = activeCategoryIndex === idx;
              return (
                <button
                  key={cat.category}
                  onClick={() => {
                    setActiveCategoryIndex(idx);
                    if (cat.skills.length > 0) {
                      setSelectedSkill({
                        name: cat.skills[0].name,
                        description: cat.skills[0].description,
                        category: cat.category,
                        proficiency: cat.skills[0].proficiency || 90,
                        usedInProjects: cat.skills[0].usedInProjects,
                      });
                    }
                  }}
                  className={`group flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'border border-gold-500/40 bg-gold-500/15 text-gold-300 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                      : 'border border-white/10 bg-surface-200/60 text-slate-400 hover:border-white/20 hover:bg-surface-100 hover:text-slate-200'
                  }`}
                >
                  <span className={isActive ? 'text-gold-400' : 'text-slate-400 group-hover:text-slate-200'}>
                    {getCategoryIcon(cat.iconName)}
                  </span>
                  <span>{cat.category}</span>
                  <span className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono ${isActive ? 'bg-gold-500/30 text-gold-200' : 'bg-white/10 text-slate-400'}`}>
                    {cat.skills.length}
                  </span>
                </button>
              );
            })}
            </div>
          </div>
        )}

        {/* Main Grid: Skills Matrix + Live Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Skills Grid (8 cols) */}
          <div className="lg:col-span-8">
            {/* Search results banner if searching */}
            {searchResults ? (
              <div className="mb-4 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>
                  Found <strong className="text-gold-400">{searchResults.length}</strong> matching skill{searchResults.length === 1 ? '' : 's'} for "{searchQuery}"
                </span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-cyber-cyan hover:underline"
                >
                  Reset filter
                </button>
              </div>
            ) : null}

            <AnimatePresence mode="wait">
              <motion.div
                key={searchQuery ? 'search' : currentCategory.category}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {(searchResults
                  ? searchResults.map((item) => ({ ...item.skill, categoryName: item.category }))
                  : currentCategory.skills.map((s) => ({ ...s, categoryName: currentCategory.category }))
                ).map((skill) => {
                  const isCurrentSelected = selectedSkill.name === skill.name;
                  return (
                    <div
                      key={skill.name}
                      onClick={() =>
                        setSelectedSkill({
                          name: skill.name,
                          description: skill.description,
                          category: skill.categoryName,
                          proficiency: skill.proficiency || 88,
                          usedInProjects: skill.usedInProjects,
                        })
                      }
                      onMouseEnter={() =>
                        setSelectedSkill({
                          name: skill.name,
                          description: skill.description,
                          category: skill.categoryName,
                          proficiency: skill.proficiency || 88,
                          usedInProjects: skill.usedInProjects,
                        })
                      }
                      className={`group cursor-pointer relative overflow-hidden rounded-xl border p-5 transition-all duration-300 ${
                        isCurrentSelected
                          ? 'border-gold-500/50 bg-surface-100/95 shadow-[0_0_25px_rgba(245,158,11,0.2)] -translate-y-1'
                          : 'border-white/[0.08] bg-surface-200/50 hover:border-white/20 hover:bg-surface-100/60'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold transition-all ${
                              isCurrentSelected
                                ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                                : 'bg-surface-300 text-slate-300 border border-white/10 group-hover:border-gold-500/30'
                            }`}
                          >
                            {skill.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="font-display text-base font-bold text-slate-100 group-hover:text-gold-300 transition-colors">
                              {skill.name}
                            </h4>
                            <span className="font-mono text-[11px] text-slate-400">
                              {skill.categoryName}
                            </span>
                          </div>
                        </div>

                        {skill.highlight && (
                          <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-2 py-0.5 text-[10px] font-mono text-gold-400">
                            Core
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-2">
                        {skill.description}
                      </p>

                      {/* Proficiency Bar */}
                      {skill.proficiency && (
                        <div className="mt-3 pt-2">
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                            <span>Proficiency Depth</span>
                            <span className="text-gold-400 font-semibold">{skill.proficiency}%</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-surface-300 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-gold-500 to-amber-400 transition-all duration-500"
                              style={{ width: `${skill.proficiency}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {skill.usedInProjects && skill.usedInProjects.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-mono text-slate-400">Applied in:</span>
                          {skill.usedInProjects.map((p) => (
                            <span
                              key={p}
                              className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-mono text-gold-300/90"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live Node Telemetry Inspector (4 cols sticky) */}
          <div className="lg:col-span-4 sticky top-28">
            <GlowCard glowColor="gold" className="border-gold-500/30 bg-surface-100/90">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-gold-400 tracking-wider">
                    SKILL TELEMETRY
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400 truncate max-w-[130px]">
                  {selectedSkill.category}
                </span>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/20 border border-gold-500/40 text-gold-300 font-display text-lg font-bold">
                    {selectedSkill.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {selectedSkill.name}
                    </h3>
                    <p className="font-mono text-xs text-cyber-cyan flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Verified from Resume</span>
                    </p>
                  </div>
                </div>

                {/* Proficiency Gauge */}
                <div className="mt-4 rounded-xl border border-white/[0.08] bg-surface-300/80 p-3">
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-400">Mastery Index</span>
                    <span className="text-gold-400 font-bold">{selectedSkill.proficiency || 90}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-surface-400 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold-500 via-amber-400 to-cyber-cyan transition-all duration-500"
                      style={{ width: `${selectedSkill.proficiency || 90}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/[0.08] bg-surface-300/80 p-4">
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block">
                    Context & Application
                  </span>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-200">
                    {selectedSkill.description}
                  </p>
                </div>

                {selectedSkill.usedInProjects && selectedSkill.usedInProjects.length > 0 && (
                  <div className="mt-4">
                    <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block mb-2">
                      Associated Production Proof
                    </span>
                    <div className="space-y-2">
                      {selectedSkill.usedInProjects.map((proj) => (
                        <div
                          key={proj}
                          className="flex items-center justify-between rounded-lg border border-gold-500/20 bg-gold-500/5 px-3 py-2 text-xs font-medium text-slate-200"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                            <span className="truncate">{proj}</span>
                          </div>
                          <a
                            href="#projects"
                            className="text-[11px] text-gold-400 hover:text-gold-300 flex items-center gap-1 font-mono shrink-0 ml-2"
                          >
                            <span>Inspect</span>
                            <ChevronRight className="h-3 w-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>BRLCoe & Project Verified</span>
                  <span className="text-emerald-400 font-semibold">Resume Match</span>
                </div>
              </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
};
