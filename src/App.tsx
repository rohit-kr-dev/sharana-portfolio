import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingDock } from './components/layout/FloatingDock';
import { CommandPalette } from './components/layout/CommandPalette';
import { ParticleBackground } from './components/ui/ParticleBackground';
import { Hero } from './components/sections/Hero';
import { BentoGrid } from './components/sections/BentoGrid';
import { Experience } from './components/sections/Experience';
import { CloudConsole } from './components/sections/CloudConsole';
import { Contact } from './components/sections/Contact';
import { ResumeModal } from './components/sections/ResumeModal';
import { Toast } from './components/ui/Toast';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col font-sans selection:bg-aws-orange selection:text-black relative">
        {/* Dynamic Cloud Topology Particle Canvas Background */}
        <ParticleBackground />

        {/* Navigation Bar */}
        <Navbar 
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Main Content Showcase */}
        <main className="flex-grow relative z-10">
          <Hero 
            onOpenResume={() => setIsResumeOpen(true)} 
            onShowToast={showToast} 
          />

          <BentoGrid />

          <Experience />

          <CloudConsole 
            onOpenResume={() => setIsResumeOpen(true)} 
            onShowToast={showToast} 
          />

          <Contact onShowToast={showToast} />
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Quick Action Dock */}
        <FloatingDock 
          onOpenResume={() => setIsResumeOpen(true)} 
          onShowToast={showToast} 
        />

        {/* In-app ATS Printable Resume Modal */}
        <ResumeModal 
          isOpen={isResumeOpen} 
          onClose={() => setIsResumeOpen(false)} 
          onShowToast={showToast} 
        />

        {/* Keyboard Command Palette (Ctrl/Cmd + K) */}
        <CommandPalette 
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          onOpenResume={() => setIsResumeOpen(true)}
          onShowToast={showToast}
        />

        {/* Interactive Toast Notifications */}
        {toastMessage && (
          <Toast 
            message={toastMessage} 
            onClose={() => setToastMessage(null)} 
          />
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
