import React from 'react';
import { Quote, Star, Award, Building2, CheckCircle2, Cloud, Terminal } from 'lucide-react';
import { LinkedInIcon } from '../ui/Icons';
import { personalInfo } from '../../data/sharanaData';

export const Testimonials: React.FC = () => {
  const endorsements = [
    {
      author: "Senior DevOps & Cloud Mentor",
      company: "Spanetdoor Private Limited",
      role: "Engineering Lead",
      location: "Bengaluru",
      avatarBg: "from-aws-orange to-amber-600",
      initials: "SD",
      quote: "Sharana demonstrated a rapid grasp of AWS containerization during his internship. He successfully managed Docker multi-stage builds and AWS ECS Fargate task deployments, showing high discipline with Infrastructure as Code and Linux troubleshooting.",
      tags: ["AWS ECS", "Docker", "Terraform", "Proactive"]
    },
    {
      author: "AWS Technical Trainer & Evaluator",
      company: "National Skill Development Corporation (NSDC)",
      role: "Cloud Program Instructor",
      location: "Moodbidri",
      avatarBg: "from-devops-teal to-blue-600",
      initials: "NS",
      quote: "Exceptional dedication during the AWS cloud labs. Sharana consistently completed complex Terraform provisioning exercises ahead of schedule and demonstrated strong grasp of CloudWatch monitoring and cost-efficient cloud design.",
      tags: ["AWS S3 & EC2", "IaC Terraform", "Quick Learner"]
    },
    {
      author: "Project Supervisor & Faculty",
      company: "Yenepoya Institute of Technology",
      role: "Dept. of Information Science & Engineering",
      location: "Moodbidri",
      avatarBg: "from-purple-500 to-indigo-600",
      initials: "YIT",
      quote: "Sharana's work on the IoT Automated Vertical Farming project highlighted his engineering versatility—bridging sensor edge hardware with cloud telemetry and automated irrigation logic.",
      tags: ["IoT Systems", "Automation", "B.E. ISE"]
    }
  ];

  return (
    <section id="endorsements" className="py-24 relative bg-[#0B0F17] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-aws-orange/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono">
            <Star className="w-3.5 h-3.5" />
            <span>Professional Peer & Mentor Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering References & Work Ethic
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Feedback from team leads, technical mentors, and academic supervisors on Sharana's cloud skills and adaptability.
          </p>
        </div>

        {/* Endorsements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {endorsements.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-aws-orange/40 transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                {/* Header Quote Icon & Stars */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-aws-orange">
                    <Quote className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1 text-amber-400 text-xs">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Quote text */}
                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.avatarBg} flex items-center justify-center text-white font-bold text-xs font-mono shadow-md`}>
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-aws-orange transition-colors">
                      {item.author}
                    </h4>
                    <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-devops-teal" />
                      <span>{item.company}</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* LinkedIn Endorsement CTA Banner */}
        <div className="mt-12 glass-card p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Verified Engineering Internship Track Record</span>
            </h4>
            <p className="text-xs text-slate-400">
              Connect directly on LinkedIn for recommendations, references, and verification of hands-on cloud experience.
            </p>
          </div>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white font-bold text-xs font-mono shadow-md transition-all shrink-0 hover:scale-105"
          >
            <LinkedInIcon className="w-4 h-4" />
            <span>Connect on LinkedIn</span>
          </a>
        </div>

      </div>
    </section>
  );
};
