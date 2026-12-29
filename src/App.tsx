import React, { useEffect, useState } from 'react';
import { ToastProvider } from './components/ui/Toast';
import { CustomCursor } from './components/ui/CustomCursor';
import { CommandPalette } from './components/ui/CommandPalette';
import { PortfolioRagAssistant } from './components/ui/PortfolioRagAssistant';
import { NatureCanvasBackground } from './components/canvas/NatureCanvasBackground';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ModelPlaygroundSection } from './components/sections/ModelPlaygroundSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { GitHubSection } from './components/sections/GitHubSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/sections/ResumeModal';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // Global Ctrl+K / Cmd+K Quick Launcher shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ToastProvider>
      <div className="relative min-h-screen text-slate-200 antialiased overflow-x-hidden cyber-grid-pattern">
        {/* Custom Glowing Cursor for Desktop */}
        <CustomCursor />

        {/* Dynamic Nature Ecosystem Background */}
        <NatureCanvasBackground />

        {/* Sticky Glass Navbar with Scroll Progress */}
        <Navbar
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onOpenCommandPalette={() => setIsCommandOpen(true)}
        />

        {/* Main Content Sections */}
        <main className="relative z-10 flex flex-col">
          <HeroSection onOpenResumeModal={() => setIsResumeModalOpen(true)} />
          <AboutSection />
          <SkillsSection />
          <ModelPlaygroundSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <AchievementsSection />
          <GitHubSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Quick Command Palette (Ctrl+K) */}
        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />

        {/* Interactive Resume Modal */}
        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />

        {/* Floating RAG AI Voice & Text Helper Agent (English / Hindi / Awadhi) */}
        <PortfolioRagAssistant
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />
      </div>
    </ToastProvider>
  );
};

export default App;
