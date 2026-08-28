import React, { useState } from 'react';
import { Mail, FileText, Send, Check, Phone, ArrowUp, Sparkles, MessageCircle } from 'lucide-react';
import { personalInfo } from '../../data/sharanaData';
import { copyToClipboard, triggerConfetti, scrollToSection } from '../../utils/helpers';
import { LinkedInIcon } from '../ui/Icons';

interface FloatingDockProps {
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({ onOpenResume, onShowToast }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await copyToClipboard(personalInfo.email);
    setCopied(true);
    triggerConfetti();
    onShowToast(`Copied ${personalInfo.email} to clipboard!`);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-fit px-3 py-2 rounded-2xl bg-[#0D121F]/90 dark:bg-[#0D121F]/90 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/80 flex items-center gap-2 sm:gap-3 animate-fadeIn">
      
      {/* Live Availability status pill */}
      <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-900/90 border border-white/5 text-[11px] font-mono text-slate-300">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>Open to Roles</span>
      </div>

      <div className="hidden md:block w-px h-5 bg-white/10" />

      {/* LinkedIn Connect */}
      <a
        href={personalInfo.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-semibold shadow-md transition-all hover:scale-105"
        title="Connect on LinkedIn"
      >
        <LinkedInIcon className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">LinkedIn</span>
      </a>

      {/* Resume Modal Trigger */}
      <button
        onClick={onOpenResume}
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-aws-orange to-amber-600 hover:from-amber-500 hover:to-aws-orange text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-105"
        title="View & Download Resume"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>Resume</span>
      </button>

      {/* Quick Email Copy */}
      <button
        onClick={handleCopyEmail}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-mono border border-white/10 hover:border-aws-orange/40 transition-all hover:scale-105"
        title="Copy email to clipboard"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-300">Copied!</span>
          </>
        ) : (
          <>
            <Mail className="w-3.5 h-3.5 text-devops-teal" />
            <span className="hidden sm:inline">Copy Email</span>
          </>
        )}
      </button>

      {/* Quick Contact Jump */}
      <button
        onClick={() => scrollToSection('contact')}
        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-white/10 transition-all hover:scale-105"
        title="Send Direct Message"
      >
        <Send className="w-3.5 h-3.5 text-aws-orange" />
      </button>
    </div>
  );
};
