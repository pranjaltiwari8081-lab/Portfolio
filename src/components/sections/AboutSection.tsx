import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
  Trophy,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlowCard } from '../ui/GlowCard';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export const AboutSection: React.FC = () => {
  const stats = portfolioData.statistics;

  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>01 // IDENTITY & TRAJECTORY</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Building <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">AI/ML & Generative AI</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Combining machine learning pipelines, deep learning, and Generative AI with clean Python REST APIs and strong CS fundamentals.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Main Story Card (Spans 8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-8"
          >
            <GlowCard glowColor="gold" className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-400">
                      <Terminal className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-100">
                        Professional Summary
                      </h3>
                      <p className="font-mono text-xs text-gold-400">
                        AI/ML Engineer • Machine Learning • Generative AI
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/10 bg-surface-300 px-3 py-1 text-xs font-mono text-slate-300">
                    <MapPin className="h-3 w-3 text-gold-400" />
                    <span>{portfolioData.personal.location}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  <p>
                    I am an <strong className="text-white font-semibold">AI/ML Engineer and B.Tech Computer Science student</strong> at Ajay Kumar Garg Engineering College, Ghaziabad (2024–2028), maintaining an <strong className="text-gold-300 font-semibold">8.5 SGPA</strong> with practical experience in machine learning pipelines, deep learning, data analysis, and AI application development.
                  </p>
                  <p>
                    At <strong className="text-white font-semibold">BRLCoe</strong> (2024 – Present), I develop machine learning models and classification pipelines for AI-driven applications, perform data cleaning, exploratory data analysis, feature engineering, model training and validation, and integrate inference workflows through <span className="text-cyber-cyan font-medium">Python REST APIs (FastAPI)</span>.
                  </p>
                  <p>
                    Skilled in <span className="text-emerald-400 font-medium">Python, SQL, Scikit-Learn, TensorFlow, Keras, XGBoost, and OpenCV</span>, I am deeply interested in <span className="text-purple-400 font-medium">Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), embeddings, Prompt Engineering, and Transformer Architecture</span>. Backed by <strong className="text-amber-400 font-semibold">350+ LeetCode problems solved</strong> and qualifying in the <strong className="text-emerald-300 font-semibold">internal SIH 2026 selection (Problem Statement 33)</strong>.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
                {[
                  'Machine Learning Pipelines',
                  'Deep Learning & Computer Vision',
                  'LLMs, RAG & Embeddings',
                  'Transformer Architecture',
                  'FastAPI & REST APIs',
                  '350+ LeetCode (DSA)',
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-surface-100/80 px-3 py-1 font-mono text-xs text-slate-300 hover:border-gold-500/40 hover:text-gold-300 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlowCard>
          </motion.div>

          {/* Academic & Hackathon Spotlight (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-4"
          >
            <GlowCard glowColor="cyan" className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-4 border-b border-white/[0.08]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-100">
                      Snapshot Highlights
                    </h3>
                    <p className="font-mono text-xs text-cyber-cyan">AKGEC Ghaziabad • 2024–2028</p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-gold-500/30 bg-gold-500/10 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-gold-300 font-medium">Current SGPA</span>
                      <span className="font-display text-xl font-extrabold text-gold-400">8.5 / 10.0</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400">
                      B.Tech in Computer Science and Engineering.
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span className="font-mono text-xs text-emerald-300 font-bold">
                        SIH 2026 Qualified
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">
                      Qualified in internal SIH 2026 selection for Problem Statement 33.
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-amber-300 font-medium">LeetCode DSA</span>
                      <span className="font-display text-lg font-bold text-amber-400">350+ Solved</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Consistent practice in data structures and algorithms.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.08] text-right">
                <span className="font-mono text-[11px] text-slate-400">
                  Ghaziabad, Uttar Pradesh
                </span>
              </div>
            </GlowCard>
          </motion.div>

          {/* 4 Animated Statistics Metrics Banner */}
          <div className="md:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
            {stats.map((st, idx) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-surface-200/50 p-5 backdrop-blur-xl transition-all duration-300 hover:border-gold-500/40 hover:bg-surface-100/70 hover:-translate-y-1"
              >
                <div className="relative z-10">
                  <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white group-hover:text-gold-300 transition-colors">
                    {typeof st.numericValue === 'number' ? (
                      <AnimatedCounter
                        value={st.numericValue}
                        decimals={st.decimals || 0}
                        suffix={st.suffix || ''}
                      />
                    ) : (
                      st.value
                    )}
                  </div>
                  <div className="mt-1 font-sans text-xs sm:text-sm font-semibold text-slate-200">
                    {st.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                    {st.subtext}
                  </div>
                </div>
                <div className="absolute -right-4 -bottom-4 h-16 w-16 rounded-full bg-gold-500/5 blur-xl group-hover:bg-gold-500/20 transition-all" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
