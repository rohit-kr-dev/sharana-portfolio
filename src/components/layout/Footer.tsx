import React from 'react';
import { Cloud, Mail, Phone, ArrowUp } from 'lucide-react';
import { personalInfo } from '../../data/sharanaData';
import { scrollToSection } from '../../utils/helpers';
import { GitHubIcon, LinkedInIcon } from '../ui/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#05070B] border-t border-white/[0.06] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-aws-orange to-amber-600 flex items-center justify-center shadow-sm">
              <Cloud className="w-4 h-4 text-slate-950 font-bold" />
            </div>
            <span className="font-mono font-bold text-sm text-white">
              {personalInfo.name} <span className="text-slate-400 font-normal text-xs">/ AWS DevOps Engineer</span>
            </span>
          </div>

          {/* Links & Socials */}
          <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span>•</span>
            <a href={`mailto:${personalInfo.email}`} className="hover:text-aws-orange transition-colors">
              {personalInfo.email}
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

        <div className="pt-8 mt-8 border-t border-white/[0.04] text-center text-[11px] text-slate-500 font-mono">
          © {new Date().getFullYear()} {personalInfo.name}. Designed & Built with Modern Cloud Architecture.
        </div>
      </div>
    </footer>
  );
};
