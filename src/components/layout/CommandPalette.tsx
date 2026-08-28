import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight, FileText, Moon, Sun, Zap, Mail, Phone, Terminal, Cloud, Layers, Cpu, UserCheck } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/sharanaData';
import { scrollToSection, copyToClipboard, triggerConfetti } from '../../utils/helpers';
import { LinkedInIcon, GitHubIcon } from '../ui/Icons';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onShowToast,
}) => {
  const [query, setQuery] = useState('');
  const { setTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'linkedin',
      title: 'Open LinkedIn Profile (sharana-shetty-565863331)',
      category: 'Social',
      icon: <LinkedInIcon className="w-4 h-4 text-[#70B5F9]" />,
      run: () => {
        window.open(personalInfo.linkedin, '_blank');
        onClose();
      }
    },
    {
      id: 'recruiter',
      title: 'View Recruiter 30-Second Snapshot & Hiring Guide',
      category: 'Hiring',
      icon: <UserCheck className="w-4 h-4 text-emerald-400" />,
      run: () => {
        scrollToSection('recruiter-hub');
        onClose();
      }
    },
    {
      id: 'resume',
      title: 'View & Download ATS Resume',
      category: 'Actions',
      icon: <FileText className="w-4 h-4 text-aws-orange" />,
      run: () => {
        onClose();
        onOpenResume();
      }
    },
    {
      id: 'pipeline-demo',
      title: 'Launch Interactive AWS CI/CD Pipeline Simulator',
      category: 'Demo',
      icon: <Layers className="w-4 h-4 text-cyan-400" />,
      run: () => {
        scrollToSection('pipeline-simulator');
        onClose();
      }
    },
    {
      id: 'copy-email',
      title: `Copy Email (${personalInfo.email})`,
      category: 'Contact',
      icon: <Mail className="w-4 h-4 text-devops-teal" />,
      run: async () => {
        await copyToClipboard(personalInfo.email);
        onShowToast('Copied email to clipboard!');
        onClose();
      }
    },
    {
      id: 'copy-phone',
      title: `Copy Phone Number (${personalInfo.phone})`,
      category: 'Contact',
      icon: <Phone className="w-4 h-4 text-emerald-400" />,
      run: async () => {
        await copyToClipboard(personalInfo.phone);
        onShowToast('Copied phone number to clipboard!');
        onClose();
      }
    },
    {
      id: 'nav-architecture',
      title: 'Go to AWS Cloud Architecture Visualizer',
      category: 'Navigation',
      icon: <Cloud className="w-4 h-4 text-purple-400" />,
      run: () => {
        scrollToSection('architecture');
        onClose();
      }
    },
    {
      id: 'nav-projects',
      title: 'Go to Featured Projects (ECS, Docker, Terraform)',
      category: 'Navigation',
      icon: <Layers className="w-4 h-4 text-aws-orange" />,
      run: () => {
        scrollToSection('projects');
        onClose();
      }
    },
    {
      id: 'nav-skills',
      title: 'Go to Technical Skills & AWS Services',
      category: 'Navigation',
      icon: <Cpu className="w-4 h-4 text-cyan-400" />,
      run: () => {
        scrollToSection('skills');
        onClose();
      }
    },
    {
      id: 'nav-console',
      title: 'Launch Interactive DevOps Terminal / CLI',
      category: 'Tools',
      icon: <Terminal className="w-4 h-4 text-emerald-400" />,
      run: () => {
        scrollToSection('console');
        onClose();
      }
    },
    {
      id: 'theme-dark',
      title: 'Switch to AWS Slate Dark Theme',
      category: 'Theme',
      icon: <Moon className="w-4 h-4 text-slate-400" />,
      run: () => {
        setTheme('dark');
        onShowToast('Theme set to AWS Dark');
        onClose();
      }
    },
    {
      id: 'theme-cyber',
      title: 'Switch to Cyber DevOps Mode',
      category: 'Theme',
      icon: <Zap className="w-4 h-4 text-devops-teal" />,
      run: () => {
        setTheme('cyber');
        triggerConfetti();
        onShowToast('Cyber DevOps Theme Activated!');
        onClose();
      }
    },
    {
      id: 'theme-light',
      title: 'Switch to Clean Light Theme',
      category: 'Theme',
      icon: <Sun className="w-4 h-4 text-amber-500" />,
      run: () => {
        setTheme('light');
        onShowToast('Theme set to Light');
        onClose();
      }
    },
  ];

  const filtered = actions.filter((act) =>
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-xl bg-[#0D131F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-slate-900/60">
          <Search className="w-5 h-5 text-aws-orange shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search (e.g., 'linkedin', 'recruiter', 'ecs', 'resume')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-white text-sm focus:outline-none placeholder-slate-500 font-mono"
          />
          <kbd className="px-2 py-0.5 text-xs bg-slate-800 text-slate-400 rounded border border-slate-700 font-mono">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-white/5">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500 font-mono">
              No matching commands or actions found.
            </div>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                onClick={action.run}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm hover:bg-white/5 group transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-slate-800 group-hover:bg-slate-700 text-slate-200">
                    {action.icon}
                  </div>
                  <div>
                    <span className="text-slate-200 group-hover:text-white font-medium">
                      {action.title}
                    </span>
                    <span className="ml-2 text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {action.category}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-aws-orange group-hover:translate-x-0.5 transition-all" />
              </button>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Navigate with mouse or keyboard</span>
          <span>Sharana • AWS DevOps Portfolio</span>
        </div>
      </div>
      <div className="fixed inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
};
