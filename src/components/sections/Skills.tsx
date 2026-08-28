import React, { useState } from 'react';
import { Cloud, Cpu, Terminal, Layers, CheckCircle2, Shield, Wrench, Sparkles, Filter } from 'lucide-react';
import { skillCategories } from '../../data/sharanaData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AWS Cloud Services', 'DevOps & Infrastructure as Code', 'Systems & Scripting'];

  const filteredCategories = selectedCategory === 'All'
    ? skillCategories
    : skillCategories.filter(cat => cat.title === selectedCategory);

  return (
    <section id="skills" className="py-24 relative bg-[#090D15] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skills & AWS Matrix
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            A comprehensive overview of cloud infrastructure, automation toolchains, and operating systems in my daily workflow.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-aws-orange text-slate-950 font-bold shadow-md shadow-aws-orange/20 scale-[1.02]'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((group, idx) => (
            <div
              key={idx}
              className="glass-card p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-aws-orange/40 transition-all space-y-6 flex flex-col justify-between"
            >
              <div>
                {/* Group Title */}
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 text-aws-orange border border-white/5">
                    {group.iconName === 'Cloud' && <Cloud className="w-5 h-5" />}
                    {group.iconName === 'Cpu' && <Cpu className="w-5 h-5" />}
                    {group.iconName === 'Terminal' && <Terminal className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-mono">
                      {group.title}
                    </h3>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {group.skills.length} core proficiencies
                    </span>
                  </div>
                </div>

                {/* Skill List with Progress Bars */}
                <div className="space-y-4 pt-4">
                  {group.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200 flex items-center gap-1.5">
                          {skill.isPrimary && (
                            <span className="w-1.5 h-1.5 rounded-full bg-aws-orange"></span>
                          )}
                          {skill.name}
                        </span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-white/5">
                          {skill.badge}
                        </span>
                      </div>
                      
                      {/* Meter bar */}
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-aws-orange to-amber-500 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom tag summary */}
              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                {group.skills.slice(0, 3).map((s, i) => (
                  <span key={i} className="text-[10px] font-mono px-2 py-1 rounded bg-slate-900/90 text-slate-400 border border-white/5">
                    #{s.name.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* AWS & DevOps Quick Tags Banner */}
        <div className="mt-12 glass-card p-6 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-aws-orange/20 border border-aws-orange/30 flex items-center justify-center text-aws-orange">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">DevOps Toolchain Highlights</h4>
              <p className="text-xs text-slate-400">AWS Fargate, ECR, S3 Lifecycle, Terraform State, Bash Scripting, Ubuntu Linux</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono border border-white/10">
              CI/CD Automation
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono border border-white/10">
              IaC Reproducibility
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
