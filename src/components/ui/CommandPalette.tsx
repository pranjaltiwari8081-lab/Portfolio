import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  FileText,
  Mail,
  Phone,
  ArrowUpRight,
  Compass,
  Code2,
  BrainCircuit,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Trophy,
  MessageSquare,
  Sparkles,
  Copy,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useToast } from './Toast';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumeModal: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  group: 'Navigation' | 'Projects' | 'Actions' | 'Profiles';
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResumeModal,
}) => {
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const navigateTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onClose();
  };

  const commands = useMemo<CommandItem[]>(
    () => [
      // Navigation
      {
        id: 'nav-about',
        label: 'About & Summary',
        subtitle: 'Identity, stats, and engineering philosophy',
        group: 'Navigation',
        icon: <Compass className="h-4 w-4 text-gold-400" />,
        action: () => navigateTo('about'),
      },
      {
        id: 'nav-skills',
        label: 'Technical Skills',
        subtitle: '8 resume categories + interactive constellation',
        group: 'Navigation',
        icon: <Code2 className="h-4 w-4 text-cyber-cyan" />,
        action: () => navigateTo('skills'),
      },
      {
        id: 'nav-playground',
        label: 'AI Model Playground',
        subtitle: 'Agri XGBoost, Fruit CNN, Loan Risk & Gemini Chatbot',
        group: 'Navigation',
        icon: <BrainCircuit className="h-4 w-4 text-emerald-400" />,
        action: () => navigateTo('ai-playground'),
      },
      {
        id: 'nav-projects',
        label: 'Projects Showcase',
        subtitle: 'All 7 verified projects from resume',
        group: 'Navigation',
        icon: <FolderGit2 className="h-4 w-4 text-amber-400" />,
        action: () => navigateTo('projects'),
      },
      {
        id: 'nav-experience',
        label: 'Experience (BRLCoe)',
        subtitle: 'AI/ML Engineer • 2024 – Present',
        group: 'Navigation',
        icon: <Briefcase className="h-4 w-4 text-gold-400" />,
        action: () => navigateTo('experience'),
      },
      {
        id: 'nav-education',
        label: 'Education (AKGEC)',
        subtitle: 'B.Tech CSE (2024–2028) • SGPA: 8.5',
        group: 'Navigation',
        icon: <GraduationCap className="h-4 w-4 text-cyber-cyan" />,
        action: () => navigateTo('education'),
      },
      {
        id: 'nav-achievements',
        label: 'Achievements',
        subtitle: '400+ LeetCode & SIH 2026 PS 33',
        group: 'Navigation',
        icon: <Trophy className="h-4 w-4 text-emerald-400" />,
        action: () => navigateTo('achievements'),
      },
      {
        id: 'nav-contact',
        label: 'Contact Section',
        subtitle: 'Send a message or copy direct coordinates',
        group: 'Navigation',
        icon: <MessageSquare className="h-4 w-4 text-purple-400" />,
        action: () => navigateTo('contact'),
      },
      // Actions
      {
        id: 'act-resume',
        label: 'Open Interactive Resume',
        subtitle: 'Preview, print, or download resume',
        group: 'Actions',
        icon: <FileText className="h-4 w-4 text-gold-400" />,
        action: () => {
          onClose();
          onOpenResumeModal();
        },
      },
      {
        id: 'act-copy-email',
        label: 'Copy Email Address',
        subtitle: portfolioData.personal.email,
        group: 'Actions',
        icon: <Copy className="h-4 w-4 text-cyan-400" />,
        action: () => {
          navigator.clipboard.writeText(portfolioData.personal.email);
          showToast('Email copied to clipboard!', 'success');
          onClose();
        },
      },
      {
        id: 'act-copy-phone',
        label: 'Copy Phone Number',
        subtitle: portfolioData.personal.phoneFormatted,
        group: 'Actions',
        icon: <Phone className="h-4 w-4 text-emerald-400" />,
        action: () => {
          navigator.clipboard.writeText(portfolioData.personal.phone);
          showToast('Phone number copied to clipboard!', 'success');
          onClose();
        },
      },
      {
        id: 'act-email',
        label: 'Compose Email in Gmail',
        subtitle: portfolioData.personal.email,
        group: 'Actions',
        icon: <Mail className="h-4 w-4 text-gold-400" />,
        action: () => {
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolioData.personal.email)}`,
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      {
        id: 'act-whatsapp',
        label: 'Chat on WhatsApp',
        subtitle: portfolioData.personal.phoneFormatted,
        group: 'Actions',
        icon: <MessageSquare className="h-4 w-4 text-emerald-400" />,
        action: () => {
          window.open(
            `https://wa.me/91${portfolioData.personal.phone}?text=${encodeURIComponent('Hi Pranjal, I saw your portfolio and would like to connect!')}`,
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      // Projects
      ...portfolioData.projects.map((p) => ({
        id: `proj-${p.id}`,
        label: p.title,
        subtitle: `${p.status} • ${p.technologies.slice(0, 3).join(', ')}`,
        group: 'Projects' as const,
        icon: <Sparkles className="h-4 w-4 text-gold-400" />,
        action: () => {
          if (p.liveUrl) {
            window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
            onClose();
          } else {
            navigateTo('projects');
          }
        },
      })),
      // External Profiles
      {
        id: 'ext-github',
        label: 'Open GitHub Profile',
        subtitle: portfolioData.personal.links.githubDisplay,
        group: 'Profiles',
        icon: <ArrowUpRight className="h-4 w-4 text-slate-300" />,
        action: () => {
          window.open(portfolioData.personal.links.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        label: 'Open LinkedIn Profile',
        subtitle: portfolioData.personal.links.linkedinDisplay,
        group: 'Profiles',
        icon: <ArrowUpRight className="h-4 w-4 text-blue-400" />,
        action: () => {
          window.open(portfolioData.personal.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-leetcode',
        label: 'Open LeetCode Profile',
        subtitle: '400+ Problems Solved',
        group: 'Profiles',
        icon: <ArrowUpRight className="h-4 w-4 text-amber-400" />,
        action: () => {
          window.open(portfolioData.personal.links.leetcode, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [onClose, onOpenResumeModal, showToast]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.subtitle.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-surface-200/95 shadow-[0_25px_70px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-gold-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Type a command, project, section, or action..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <kbd className="rounded-md border border-white/15 bg-surface-300 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-slate-400">
                  No matching commands for "{query}"
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cmd.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={cmd.action}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-gold-500/15 border border-gold-500/35 text-white'
                          : 'border border-transparent text-slate-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-300 border border-white/10 shrink-0">
                          {cmd.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-medium truncate">
                            {cmd.label}
                          </div>
                          <div className="text-[11px] font-mono text-slate-400 truncate">
                            {cmd.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-500 shrink-0 uppercase">
                        {cmd.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/10 bg-surface-300/60 px-4 py-2 text-[10px] font-mono text-slate-400">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Execute</span>
              </div>
              <span className="text-gold-400">Quick Launcher • Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
