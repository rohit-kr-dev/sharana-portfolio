import React from 'react';
import { Cloud, Cpu, Terminal, ShieldCheck, Box, Server, CheckCircle2, ArrowRight } from 'lucide-react';
import { personalInfo } from '../../data/sharanaData';

export const AboutSkills: React.FC = () => {
  const highlights = [
    {
      title: "AWS ECS & Containerization",
      desc: "Deployed production Dockerized web applications on AWS ECS Fargate, managed container image lifecycle & vulnerability scanning on Amazon ECR.",
      icon: <Box className="w-4 h-4 text-cyan-400" />
    },
    {
      title: "Terraform Infrastructure as Code",
      desc: "Provisioned reproducible multi-tier AWS environments (VPC, Subnets, EC2, IAM, Security Groups) with zero manual drift.",
      icon: <Server className="w-4 h-4 text-purple-400" />
    },
    {
      title: "S3 Backups & SES Automation",
      desc: "Engineered automated data backup policies on Amazon S3 and configured Amazon SES for reliable transactional notifications.",
      icon: <Cloud className="w-4 h-4 text-aws-orange" />
    },
    {
      title: "Linux Systems & Scripting",
      desc: "Extensive Linux administration (Ubuntu, CentOS), writing robust Bash scripts to automate server bootstrapping and routine health checks.",
      icon: <Terminal className="w-4 h-4 text-emerald-400" />
    }
  ];

  const skillGroups = [
    {
      title: "AWS Cloud Services",
      skills: ["AWS ECS Fargate", "Amazon ECR", "Amazon S3", "AWS EC2", "AWS SES", "AWS Lambda", "AWS VPC", "CloudWatch"]
    },
    {
      title: "DevOps & Infrastructure as Code",
      skills: ["Docker & Multi-stage", "Terraform (IaC)", "CI/CD Pipeline Concepts", "Git & GitHub Actions", "Microservices Architecture"]
    },
    {
      title: "Systems, OS & Programming",
      skills: ["Linux (Ubuntu, CentOS)", "Bash Shell Scripting", "Core Java (IIT Bombay Certified)", "REST APIs & Networking"]
    }
  ];

  return (
    <section id="about" className="py-20 relative bg-[#07090E] border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            About & Core Competencies
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A concise overview of cloud infrastructure, container workflows, and systems engineering experience.
          </p>
        </div>

        {/* 4 Clean Highlights Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-5 sm:p-6 rounded-2xl border border-white/[0.08] hover:border-aws-orange/40 transition-all space-y-2.5 group"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-slate-900 border border-white/[0.06]">
                  {item.icon}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-aws-orange transition-colors">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Organized Clean Skill Pills Grid */}
        <div className="space-y-6 pt-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 text-center">
            Technical Toolchain & Stack
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {skillGroups.map((group, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900/60 border border-white/[0.06] space-y-3"
              >
                <h4 className="text-xs font-mono font-bold text-aws-orange">
                  {group.title}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-200 border border-white/[0.04]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
