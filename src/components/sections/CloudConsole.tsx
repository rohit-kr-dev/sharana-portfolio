import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Play, Sparkles } from 'lucide-react';
import { personalInfo, projectsData, skillCategories } from '../../data/sharanaData';
import { SpotlightCard } from '../ui/SpotlightCard';

interface CloudConsoleProps {
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const CloudConsole: React.FC<CloudConsoleProps> = ({ onOpenResume }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'aws --version',
      output: <span className="text-emerald-400">aws-cli/2.15.22 Python/3.11.8 Linux/5.15.0-generic botocore/2.4.2</span>
    },
    {
      command: 'cat welcome.txt',
      output: (
        <div className="text-slate-300 space-y-1">
          <div>🚀 Welcome to <strong className="text-aws-orange">Sharana's AWS DevOps Cloud Terminal</strong>!</div>
          <div>Type <span className="text-cyan-400 font-bold">help</span> to view available commands, or try <span className="text-amber-400 font-bold">terraform plan</span>, <span className="text-emerald-400 font-bold">docker ps</span>, or <span className="text-purple-400 font-bold">cat resume.txt</span>.</div>
        </div>
      )
    }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    let response: React.ReactNode;

    switch (lower) {
      case 'help':
        response = (
          <div className="space-y-1 text-slate-300">
            <div className="text-aws-orange font-bold">Available Cloud & DevOps Commands:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs pt-1">
              <div><span className="text-cyan-400 font-bold">whoami</span> - Display engineer profile</div>
              <div><span className="text-cyan-400 font-bold">skills</span> - List AWS & DevOps toolchains</div>
              <div><span className="text-cyan-400 font-bold">projects</span> - Display deployed projects</div>
              <div><span className="text-cyan-400 font-bold">cat resume.txt</span> - Open in-depth resume</div>
              <div><span className="text-cyan-400 font-bold">terraform plan</span> - Execute IaC preview</div>
              <div><span className="text-cyan-400 font-bold">docker ps</span> - View container status</div>
              <div><span className="text-cyan-400 font-bold">aws s3 ls</span> - List S3 buckets</div>
              <div><span className="text-cyan-400 font-bold">linkedin</span> - Open verified LinkedIn profile</div>
              <div><span className="text-cyan-400 font-bold">contact</span> - Show email, phone & social</div>
              <div><span className="text-cyan-400 font-bold">clear</span> - Clear terminal buffer</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="text-slate-300 space-y-1">
            <div className="text-aws-orange font-bold">{personalInfo.name} - {personalInfo.role}</div>
            <div>📍 Location: {personalInfo.location}</div>
            <div>🎓 Education: B.E. Information Science and Engineering (Yenepoya Institute of Tech)</div>
            <div>💼 Focus: AWS Cloud Infrastructure, Docker Containerization, Terraform IaC & Automation</div>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-2 text-slate-300">
            <div className="text-aws-orange font-bold">⚡ Technical Competencies:</div>
            {skillCategories.map((c, i) => (
              <div key={i} className="text-xs">
                <span className="text-devops-teal font-semibold">[{c.title}]: </span>
                <span>{c.skills.map(s => s.name).join(', ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="space-y-2 text-slate-300">
            <div className="text-aws-orange font-bold">📦 Deployed Engineering Projects:</div>
            {projectsData.map((p, i) => (
              <div key={i} className="text-xs">
                <span className="text-emerald-400 font-bold">#{i + 1} {p.title}</span>
                <span className="text-slate-400"> ({p.tags.join(', ')})</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'cat resume.txt':
      case 'resume':
        response = (
          <div className="text-slate-300 space-y-1">
            <div className="text-emerald-400 font-bold">📄 Triggering ATS Resume Viewer modal...</div>
            <div className="text-xs text-slate-400">Opening full credentials for Sharana (AWS DevOps Engineer).</div>
          </div>
        );
        onOpenResume();
        break;

      case 'terraform plan':
        response = (
          <div className="font-mono text-xs space-y-1">
            <div className="text-cyan-400">Terraform will perform the following actions:</div>
            <div className="text-emerald-400">+ resource "aws_ecs_cluster" "sharana_prod"</div>
            <div className="text-emerald-400">+ resource "aws_ecr_repository" "sharana_app"</div>
            <div className="text-emerald-400">+ resource "aws_s3_bucket" "asset_backups"</div>
            <div className="text-emerald-400">+ resource "aws_security_group" "allow_tls"</div>
            <div className="text-amber-400 font-bold pt-1">Plan: 4 to add, 0 to change, 0 to destroy.</div>
          </div>
        );
        break;

      case 'docker ps':
        response = (
          <div className="font-mono text-xs overflow-x-auto text-slate-300 space-y-1">
            <div className="text-slate-500">CONTAINER ID   IMAGE                 COMMAND                  CREATED         STATUS         PORTS</div>
            <div className="text-emerald-400">{"a9c1e7f3b812   sharana/login-app:v1  \"nginx -g 'daemon...\"    2 hours ago     Up 2 hours     0.0.0.0:80->80/tcp"}</div>
            <div className="text-cyan-400">{"5f88b021c901   sharana/auth-api:v1   \"docker-entrypoint...\"   2 hours ago     Up 2 hours     0.0.0.0:3000->3000/tcp"}</div>
          </div>
        );
        break;

      case 'aws s3 ls':
        response = (
          <div className="font-mono text-xs space-y-1 text-slate-300">
            <div>2025-01-15 08:30:12 <span className="text-amber-400">s3://sharana-devops-static-assets</span></div>
            <div>2025-02-10 14:15:45 <span className="text-amber-400">s3://sharana-ecs-task-backups</span></div>
            <div>2025-03-01 11:00:22 <span className="text-amber-400">s3://sharana-terraform-state-prod</span></div>
          </div>
        );
        break;

      case 'linkedin':
        response = (
          <div className="text-slate-300 space-y-1 text-xs">
            <div className="text-[#70B5F9] font-bold">🔗 LinkedIn Profile:</div>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-devops-teal underline">
              {personalInfo.linkedin}
            </a>
          </div>
        );
        window.open(personalInfo.linkedin, '_blank');
        break;

      case 'contact':
        response = (
          <div className="text-slate-300 space-y-1 text-xs">
            <div className="text-aws-orange font-bold">📬 Contact Coordinates:</div>
            <div>Email: <span className="text-cyan-400">{personalInfo.email}</span></div>
            <div>Phone: <span className="text-emerald-400">{personalInfo.phone}</span></div>
            <div>Location: {personalInfo.location}</div>
            <div>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-devops-teal underline">{personalInfo.linkedin}</a></div>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'sudo rm -rf /':
      case 'rm -rf /':
        response = (
          <div className="text-rose-400 font-bold">
            🚨 Permission Denied: Nice try! Sharana's AWS infrastructure is immutable and protected by IAM least-privilege policies! 🛡️
          </div>
        );
        break;

      default:
        response = (
          <div className="text-rose-400 text-xs">
            bash: {cmd}: command not found. Type <span className="text-cyan-400 font-bold underline">help</span> for valid commands.
          </div>
        );
    }

    setHistory((prev) => [...prev, { command: cmd, output: response }]);
    setInput('');
  };

  const handleQuickCommand = (cmd: string) => {
    setInput(cmd);
    inputRef.current?.focus();
  };

  return (
    <section id="console" className="py-20 relative bg-[#07090E] border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive CLI Shell</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            DevOps Cloud Console
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Run live commands or click shortcuts to explore infrastructure state.
          </p>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['help', 'whoami', 'terraform plan', 'docker ps', 'aws s3 ls', 'skills', 'cat resume.txt'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleQuickCommand(cmd)}
              className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-white/[0.08] hover:border-aws-orange/40 transition-colors"
            >
              $ {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window */}
        <div className="terminal-window rounded-2xl overflow-hidden shadow-2xl border border-white/[0.1]">
          
          {/* Top Bar */}
          <div className="bg-[#0E131E] px-4 py-3 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs text-slate-400 font-mono ml-2">
                sharana@aws-node:~ (bash)
              </span>
            </div>
            <button
              onClick={() => setHistory([])}
              className="text-[11px] font-mono text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800"
              title="Clear terminal"
            >
              clear
            </button>
          </div>

          {/* Terminal Body */}
          <div className="p-5 bg-[#06090F] min-h-[260px] max-h-[380px] overflow-y-auto font-mono text-xs space-y-3">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-aws-orange">
                  <span className="text-emerald-400">sharana@aws:~$</span>
                  <span className="text-white font-semibold">{item.command}</span>
                </div>
                <div className="pl-4 text-slate-300">
                  {item.output}
                </div>
              </div>
            ))}

            {/* Input Form */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <span className="text-emerald-400 shrink-0">sharana@aws:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type command (e.g. 'help', 'terraform plan', 'cat resume.txt')..."
                className="w-full bg-transparent text-white focus:outline-none placeholder-slate-600 font-mono text-xs"
                autoFocus
              />
              <button
                type="submit"
                className="p-1 text-slate-400 hover:text-aws-orange"
                aria-label="Send"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Bottom Status */}
          <div className="px-4 py-2 bg-[#0A0D15] border-t border-white/[0.04] flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Connected to AWS Host (ap-south-1)
            </span>
            <span>UTF-8</span>
          </div>

        </div>

      </div>
    </section>
  );
};
