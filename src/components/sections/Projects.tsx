import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, Box, Server, Cpu, Cloud, X } from 'lucide-react';
import { projectsData } from '../../data/sharanaData';
import { Project } from '../../types/portfolio';
import { GitHubIcon } from '../ui/Icons';

export const Projects: React.FC = () => {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  // Take the top 3 high-impact featured projects to keep the page clean and non-overwhelming
  const featuredList = projectsData.slice(0, 3);

  return (
    <section id="projects" className="py-20 relative bg-[#090D15] border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-world deployments across containerization, Infrastructure as Code, and cloud automation.
          </p>
        </div>

        {/* 3 Clean Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredList.map((project) => (
            <div
              key={project.id}
              className="glass-card p-6 rounded-2xl border border-white/[0.08] hover:border-aws-orange/40 transition-all flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-3">
                {/* Category badge */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-900 text-aws-orange border border-aws-orange/20 font-semibold">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">
                    Verified
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-aws-orange transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[11px] font-mono text-devops-teal mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Quick Highlights */}
                <div className="space-y-1 pt-1">
                  {project.highlights.slice(0, 2).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-400">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Tags & Buttons */}
              <div className="pt-4 border-t border-white/[0.06] space-y-3">
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-white/[0.04]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-aws-orange hover:text-amber-300 font-medium transition-colors"
                  >
                    <Layers className="w-3 h-3" />
                    <span>Architecture Flow</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-mono border border-white/[0.06] transition-colors"
                    >
                      <GitHubIcon className="w-3 h-3" />
                      <span>Code</span>
                      <ArrowUpRight className="w-2.5 h-2.5 opacity-70" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Architecture Deep Dive Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div 
            className="w-full max-w-xl bg-[#0F1420] border border-white/15 rounded-2xl p-6 space-y-5 shadow-2xl animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono text-aws-orange font-bold uppercase">
                  {activeModalProject.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {activeModalProject.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-mono uppercase font-bold text-slate-400 mb-1.5">
                  Architecture Pipeline:
                </h4>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-white/10 font-mono text-[11px] text-emerald-300 leading-relaxed overflow-x-auto">
                  {activeModalProject.architectureDiagram?.map((line, i) => (
                    <div key={i}>{line}</div>
                  )) || 'Docker Container -> AWS ECR -> AWS ECS Fargate -> Amazon S3'}
                </div>
              </div>

              <div>
                <h4 className="font-mono uppercase font-bold text-slate-400 mb-1.5">
                  Key Technical Outcomes:
                </h4>
                <ul className="space-y-1.5 text-slate-300 text-xs">
                  {activeModalProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-aws-orange shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-4 py-1.5 rounded-xl bg-aws-orange text-slate-950 font-bold text-xs shadow-sm"
              >
                Close
              </button>
            </div>
          </div>
          <div className="fixed inset-0 -z-10" onClick={() => setActiveModalProject(null)}></div>
        </div>
      )}
    </section>
  );
};
