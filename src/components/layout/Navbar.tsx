import React, { useState, useEffect } from 'react';
import { Cloud, Moon, Sun, Zap, Menu, X, FileText, Search, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/sharanaData';
import { scrollToSection } from '../../utils/helpers';
import { LinkedInIcon } from '../ui/Icons';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenCommandPalette }) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Architecture & Bento', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'CLI Shell', id: 'console' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#07090E]/90 backdrop-blur-md border-b border-white/[0.08] shadow-lg' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo / Brand */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-aws-orange to-amber-600 flex items-center justify-center shadow-md shadow-aws-orange/20 group-hover:scale-105 transition-transform">
              <Cloud className="w-5 h-5 text-slate-950 font-bold" />
            </div>
            <div className="flex items-center gap-1.5 font-mono font-bold text-sm sm:text-base">
              <span className="text-white">{personalInfo.name}</span>
              <span className="text-aws-orange text-xs font-semibold">.devops</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/70 px-4 py-1.5 rounded-full border border-white/[0.06] backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="px-3.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] rounded-full transition-all duration-150"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* LinkedIn Quick Connect */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0077B5]/15 hover:bg-[#0077B5] text-[#70B5F9] hover:text-white text-xs font-medium border border-[#0077B5]/30 transition-all"
              title="LinkedIn Profile"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-70" />
            </a>

            {/* Command Palette */}
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-400 text-xs border border-white/[0.08] font-mono"
              title="Command Palette (Ctrl+K)"
            >
              <Search className="w-3 h-3 text-aws-orange" />
              <span>Ctrl+K</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/[0.08] transition-all"
              title={`Theme: ${theme}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' && <Moon className="w-3.5 h-3.5 text-aws-orange" />}
              {theme === 'cyber' && <Zap className="w-3.5 h-3.5 text-devops-teal" />}
              {theme === 'light' && <Sun className="w-3.5 h-3.5 text-amber-500" />}
            </button>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-aws-orange to-amber-600 hover:from-amber-500 hover:to-aws-orange text-slate-950 font-bold text-xs shadow-sm transition-all hover:scale-105"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-900 text-slate-300 border border-white/[0.08]"
              aria-label="Toggle theme"
            >
              {theme === 'dark' && <Moon className="w-4 h-4 text-aws-orange" />}
              {theme === 'cyber' && <Zap className="w-4 h-4 text-devops-teal" />}
              {theme === 'light' && <Sun className="w-4 h-4 text-amber-500" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 text-white border border-white/[0.08]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0A0D15]/95 border-b border-white/[0.08] backdrop-blur-xl px-4 pt-3 pb-5 animate-fadeIn">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="text-left px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-aws-orange hover:bg-white/[0.05] rounded-lg transition-colors"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-col gap-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#0077B5] text-white font-semibold text-xs shadow-sm"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
              </a>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-aws-orange text-slate-950 font-bold text-xs shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
