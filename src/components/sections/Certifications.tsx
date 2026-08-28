import React from 'react';
import { Award, CheckCircle2, Cloud, Code, Cpu, Sparkles, ExternalLink } from 'lucide-react';
import { certificationsData } from '../../data/sharanaData';

export const Certifications: React.FC = () => {
  const getBadgeIcon = (type: string) => {
    switch (type) {
      case 'AWS':
        return <Cloud className="w-5 h-5 text-aws-orange" />;
      case 'Code':
        return <Code className="w-5 h-5 text-devops-teal" />;
      case 'IoT':
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      default:
        return <Award className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section id="certifications" className="py-20 relative bg-[#0B0F17] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>Recognitions & Certifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Courses, Certifications & Achievements
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Formal technical certifications and engineering accomplishments from esteemed institutions.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-aws-orange/40 transition-all flex items-start gap-4 group"
            >
              <div className="p-3 rounded-xl bg-slate-900/90 border border-white/10 shrink-0 group-hover:scale-110 transition-transform shadow-md">
                {getBadgeIcon(cert.badgeType)}
              </div>

              <div className="space-y-2 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-aws-orange border border-white/5">
                    {cert.year}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-aws-orange transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-devops-teal font-medium">
                  {cert.issuer}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed pt-1">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
