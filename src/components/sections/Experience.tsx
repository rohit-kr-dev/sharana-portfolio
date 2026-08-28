import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, GraduationCap, Building2, Award } from 'lucide-react';
import { experienceData, educationData, certificationsData } from '../../data/sharanaData';
import { SpotlightCard } from '../ui/SpotlightCard';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-[#06080D] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-400 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience & Education
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Chronological engineering track record across cloud internships and academic foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Work Experience (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 pb-1">
              <Briefcase className="w-4 h-4 text-aws-orange" />
              <h3 className="text-base font-bold text-white font-mono">
                Professional Experience
              </h3>
            </div>

            <div className="space-y-4">
              {experienceData.slice(0, 2).map((item) => (
                <SpotlightCard
                  key={item.id}
                  className="p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-white">
                        {item.role}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium mt-0.5">
                        <Building2 className="w-3.5 h-3.5 text-devops-teal" />
                        <span>{item.company}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-white/[0.06]">
                        <Calendar className="w-3 h-3 text-aws-orange" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center justify-end gap-1 text-[11px] text-slate-500 mt-1 font-mono">
                        <MapPin className="w-3 h-3" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-300 pt-1">
                    {item.bullets.slice(0, 4).map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {item.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/[0.04]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certifications (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 pb-1">
              <GraduationCap className="w-4 h-4 text-devops-teal" />
              <h3 className="text-base font-bold text-white font-mono">
                Education & Credentials
              </h3>
            </div>

            {/* Education Card */}
            {educationData.map((edu, idx) => (
              <SpotlightCard
                key={idx}
                className="p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-devops-teal/10 text-devops-teal border border-devops-teal/30">
                    B.E. Degree
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-emerald-400 font-bold border border-emerald-500/20">
                    {edu.score}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">
                    {edu.institution}
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {edu.degree}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400 mt-1">
                    {edu.period} • {edu.location}
                  </p>
                </div>
              </SpotlightCard>
            ))}

            {/* Certifications List */}
            <SpotlightCard className="p-6 space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase text-slate-400 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Certifications & Achievements</span>
              </h4>

              <div className="space-y-3">
                {certificationsData.slice(0, 3).map((cert, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-white/[0.04] space-y-0.5">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-white font-semibold">{cert.title}</strong>
                      <span className="text-[10px] font-mono text-aws-orange">{cert.year}</span>
                    </div>
                    <p className="text-[11px] text-devops-teal font-mono">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

          </div>

        </div>

      </div>
    </section>
  );
};
