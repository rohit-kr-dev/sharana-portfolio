import React from 'react';
import { Cloud, ShieldCheck, Terminal, Server, Cpu, Award, MapPin, Mail, Phone, ExternalLink, CheckCircle } from 'lucide-react';
import { personalInfo } from '../../data/sharanaData';
import { scrollToSection } from '../../utils/helpers';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <Cloud className="w-6 h-6 text-aws-orange" />,
      title: "AWS Cloud Infrastructure",
      description: "Hands-on expertise configuring EC2 instances, S3 buckets, ECS clusters, ECR repositories, SES email delivery, and Lambda functions."
    },
    {
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      title: "Containerization & Microservices",
      description: "Packaging microservices with optimized Docker builds, managing container image registries on AWS ECR, and orchestrating on AWS ECS."
    },
    {
      icon: <Server className="w-6 h-6 text-purple-400" />,
      title: "Infrastructure as Code (Terraform)",
      description: "Declarative infrastructure automation provisioning modular VPCs, subnets, EC2 nodes, IAM security policies, and S3 state stores."
    },
    {
      icon: <Terminal className="w-6 h-6 text-emerald-400" />,
      title: "Linux & Systems Automation",
      description: "Deep Linux administration (Ubuntu, CentOS), writing robust Bash scripts to automate server setups, backups, and operational checks."
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-aws-orange/10 border border-aws-orange/30 text-aws-orange text-xs font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Profile & Engineering Ethos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Sharana
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Dedicated AWS DevOps Engineer turning complex cloud architectures into automated, resilient, and reproducible infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Core Values */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Cloud & DevOps Specialization</span>
              </h3>
              
              {personalInfo.bio.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-aws-orange shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-devops-teal shrink-0" />
                  <span className="truncate">{personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{personalInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>B.E. Information Science</span>
                </div>
              </div>
            </div>

            {/* Quick Checklist */}
            <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Key Engineering Focus Areas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                {[
                  "AWS ECS & Fargate Deployments",
                  "Automated IaC via Terraform",
                  "Linux System Hardening",
                  "S3 Lifecycle & Backup Policies",
                  "SES Transactional Email Routing",
                  "Cloud Cost & Resource Efficiency",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 4 Architectural Pillars Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-white/10 hover:border-aws-orange/50 transition-all hover:scale-[1.02] space-y-3 group"
              >
                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 w-fit group-hover:scale-110 transition-transform shadow-md">
                  {pillar.icon}
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-aws-orange transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
