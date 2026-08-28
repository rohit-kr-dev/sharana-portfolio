import React from 'react';
import { UserCheck, Briefcase, MapPin, Calendar, Clock, Award, CheckCircle2, ArrowUpRight, FileText, Mail, Phone, Sparkles } from 'lucide-react';
import { personalInfo } from '../../data/sharanaData';
import { copyToClipboard, triggerConfetti } from '../../utils/helpers';
import { LinkedInIcon } from '../ui/Icons';

interface RecruiterHubProps {
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

export const RecruiterHub: React.FC<RecruiterHubProps> = ({ onOpenResume, onShowToast }) => {
  const summary = personalInfo.recruiterSummary;

  const handleCopyEmail = async () => {
    await copyToClipboard(personalInfo.email);
    triggerConfetti();
    onShowToast(`Copied ${personalInfo.email} to clipboard!`);
  };

  return (
    <section id="recruiter-hub" className="py-24 relative bg-[#070A10] border-t border-white/5 overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-aws-orange/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-devops-teal/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Recruiter & Hiring Manager Fast-Track</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            30-Second Candidate Snapshot
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Key hiring parameters, verified cloud competencies, and instant contact channels for talent acquisition teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Quick Facts & Availability Matrix (5 cols) */}
          <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {personalInfo.name}
                  </h3>
                  <p className="text-xs font-mono text-aws-orange font-semibold mt-0.5">
                    {summary.headline}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active Candidate
                </span>
              </div>

              {/* Hiring Parameters List */}
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <Briefcase className="w-4 h-4 text-aws-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Target Roles:</span>
                    <span className="text-slate-300">{summary.targetRoles.join(', ')}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-devops-teal shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Availability / Notice Period:</span>
                    <span className="text-emerald-400 font-mono font-semibold">{summary.noticePeriod}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Location & Work Mode:</span>
                    <span className="text-slate-300">{summary.locationPreferences}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Education & Degree:</span>
                    <span className="text-slate-300">B.E. Information Science and Engineering (Yenepoya Institute of Tech)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Recruiter Action Buttons */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white font-bold text-xs font-mono transition-all shadow-lg hover:scale-[1.01]"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>Message Sharana on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={onOpenResume}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-aws-orange hover:bg-amber-500 text-slate-950 font-bold text-xs transition-all shadow-md"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume (ATS)</span>
                </button>

                <button
                  onClick={handleCopyEmail}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-white/10 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-devops-teal" />
                  <span>Copy Email</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Key Differentiators & Why Hire Sharana (7 cols) */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2">
                <Sparkles className="w-5 h-5 text-aws-orange" />
                <h3 className="text-xl font-bold text-white font-mono">
                  Why Hire Sharana? Core ROI & Cloud Strengths
                </h3>
              </div>

              {/* Differentiator Cards */}
              <div className="space-y-3">
                {summary.keyDifferentiators.map((diff, idx) => {
                  const [title, description] = diff.split(': ');
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-900/70 border border-white/5 hover:border-aws-orange/30 transition-all flex items-start gap-3"
                    >
                      <div className="p-1.5 rounded-lg bg-aws-orange/10 text-aws-orange shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <strong className="text-white font-bold block mb-0.5">
                          {title}
                        </strong>
                        <span className="text-slate-300 leading-relaxed">
                          {description}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Top Verified Skill Chips */}
              <div className="pt-2">
                <span className="text-xs font-mono font-bold uppercase text-slate-400 block mb-2">
                  Key Toolchains & AWS Capabilities:
                </span>
                <div className="flex flex-wrap gap-2">
                  {summary.topSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-800/90 text-slate-200 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Contact Coordinates */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-200 font-semibold">{personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-aws-orange" />
                <span className="text-slate-200 font-semibold">{personalInfo.email}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
