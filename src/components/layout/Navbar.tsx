import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileText, Send, Search } from 'lucide-react';

interface NavbarProps {
  onOpenResumeModal: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResumeModal,
  onOpenCommandPalette,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = [
        'hero',
        'about',
        'skills',
        'ai-playground',
        'projects',
        'experience',
        'education',
        'achievements',
        'github',
        'contact',
      ];
      const scrollPos = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sections[i] === 'github' ? 'achievements' : sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 py-2.5 shadow-[0_4px_30px_rgba(0,0,0,0.55)] backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Smooth Scroll Progress Bar */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-gold-400 via-cyber-cyan to-emerald-400 z-50"
        style={{ scaleX }}
      />

      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo — strictly single-line, face-centered avatar */}
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-2.5 sm:gap-3 text-white transition-opacity hover:opacity-95"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold-400/55 bg-surface-100 shadow-[0_0_15px_rgba(245,158,11,0.28)] group-hover:shadow-[0_0_22px_rgba(245,158,11,0.48)] transition-all">
            <img
              src="/pranjal-profile.jpg"
              alt="Pranjal Tiwari"
              className="h-full w-full object-cover object-[50%_18%] scale-[1.35]"
            />
          </div>
          <div className="flex flex-col justify-center leading-none">
            <span className="font-display text-sm sm:text-[15px] font-bold tracking-wider text-slate-100 whitespace-nowrap group-hover:text-gold-300 transition-colors">
              PRANJAL TIWARI
            </span>
            <span className="font-mono text-[10px] text-gold-400 mt-1 tracking-[0.14em] whitespace-nowrap">
              AI/ML ENGINEER
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-surface-200/65 p-1 backdrop-blur-md xl:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative whitespace-nowrap px-3 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 rounded-full ${
                  isActive
                    ? 'text-gold-300 font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 rounded-full bg-gold-500/15 border border-gold-500/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-surface-100/70 px-3 py-2 text-xs font-mono text-slate-300 backdrop-blur-md transition-all hover:border-cyber-cyan/40 hover:bg-cyber-cyan/10 hover:text-cyber-cyan"
            title="Open Quick Launcher (Ctrl+K)"
            aria-label="Open Command Palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden 2xl:inline rounded border border-white/15 bg-surface-300 px-1.5 py-0.5 text-[10px] text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={onOpenResumeModal}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-surface-100/70 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-md transition-all hover:border-gold-500/40 hover:bg-gold-500/10 hover:text-gold-300"
          >
            <FileText className="h-3.5 w-3.5 text-gold-400" />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            className="group relative flex items-center gap-1.5 whitespace-nowrap overflow-hidden rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 px-4 py-2 text-xs font-semibold text-slate-950 shadow-glow-gold transition-all duration-300 hover:brightness-110"
          >
            <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            <span>Connect</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            onClick={onOpenCommandPalette}
            className="rounded-lg border border-white/10 bg-surface-100 p-2 text-slate-300 md:hidden"
            aria-label="Quick Search"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            onClick={onOpenResumeModal}
            className="rounded-lg border border-gold-500/30 bg-surface-100 p-2 text-gold-400 md:hidden"
            aria-label="View Resume"
          >
            <FileText className="h-4 w-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-white/10 bg-surface-100/80 p-2 text-slate-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="border-b border-white/10 bg-surface-300/95 px-6 py-6 backdrop-blur-2xl xl:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06] hover:text-gold-300 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-2 pt-4 border-t border-white/10 md:hidden">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResumeModal();
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gold-500/40 bg-gold-500/10 py-3 text-xs font-semibold text-gold-300"
                >
                  <FileText className="h-4 w-4 text-gold-400" />
                  <span>View Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 py-3 text-xs font-semibold text-slate-950 shadow-glow-gold"
                >
                  <Send className="h-4 w-4" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
