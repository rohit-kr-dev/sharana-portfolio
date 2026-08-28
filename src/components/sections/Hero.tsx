import React, { useState, useEffect } from 'react';
import { Cloud, ArrowRight, FileText, Check, Copy, ArrowUpRight, Play, Server, Box, Database, ShieldCheck, Zap, Layers } from 'lucide-react';
import { personalInfo } from '../../data/sharanaData';
import { scrollToSection, copyToClipboard, triggerConfetti } from '../../utils/helpers';
import { LinkedInIcon } from '../ui/Icons';
import { SpotlightCard } from '../ui/SpotlightCard';

interface HeroProps {
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onShowToast }) => {
  const [copied, setCopied] = useState(false);
  const [selectedNode, setSelectedNode] = useState<'alb' | 'ecs' | 's3' | 'terraform'>('ecs');
  const [packetActive, setPacketActive] = useState(false);
  const [requestCount, setRequestCount] = useState(148);

  const handleCopyEmail = async () => {
    await copyToClipboard(personalInfo.email);
    setCopied(true);
    triggerConfetti();
    onShowToast(`Copied ${personalInfo.email} to clipboard!`);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendPacket = () => {
    setPacketActive(true);
    setRequestCount((c) => c + 1);
    triggerConfetti();
    onShowToast('HTTP 200 OK — Traffic routed through ALB to AWS ECS Task in 14ms!');
    setTimeout(() => setPacketActive(false), 1200);
  };

  const nodeDetails = {
    alb: {
      title: "AWS Application Load Balancer (ALB)",
      role: "Traffic Distribution & TLS Termination",
      metric: "Latency: 14ms | Target Group: Healthy",
      code: `resource "aws_lb" "main" {\n  name               = "sharana-ecs-alb"\n  load_balancer_type = "application"\n  subnets            = module.vpc.public_subnets\n}`
    },
    ecs: {
      title: "AWS ECS Fargate Container Tasks",
      role: "Dockerized Microservice Compute",
      metric: "Tasks: 2/2 Running | CPU: 18.2% | Memory: 340MB",
      code: `resource "aws_ecs_task_definition" "app" {\n  family                   = "sharana-app"\n  requires_compatibilities = ["FARGATE"]\n  cpu                      = "256"\n  memory                   = "512"\n}`
    },
    s3: {
      title: "Amazon S3 & Backup Lifecycles",
      role: "Static Assets & Durable Archives",
      metric: "Storage: Encrypted (AES-256) | Lifecycle: Glacier Transition (30d)",
      code: `resource "aws_s3_bucket" "assets" {\n  bucket = "sharana-prod-assets"\n}`
    },
    terraform: {
      title: "Terraform Infrastructure as Code",
      role: "Automated & Immutable Cloud State",
      metric: "State: S3 Backend Locked | Drift: 0%",
      code: `terraform {\n  backend "s3" {\n    bucket = "sharana-tf-state"\n    region = "ap-south-1"\n  }\n}`
    }
  };

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        
        {/* Top Status Pill */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-white/[0.1] shadow-lg shadow-black/40 backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-slate-200">
              <strong className="text-aws-orange">AWS DevOps Engineer</strong> • Bengaluru, IN (Available for Roles)
            </span>
          </div>
        </div>

        {/* 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headlines & High-Impact CTA (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                Deploying Scalable <span className="gradient-text-aws">Cloud & IaC</span> Systems
              </h1>
              <p className="text-lg sm:text-xl font-mono text-devops-teal font-medium">
                {personalInfo.name} — AWS Cloud & Container Specialist
              </p>
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-lg">
                Hands-on experience deploying containerized microservices on <strong className="text-white">AWS ECS</strong>, automating Infrastructure as Code with <strong className="text-white">Terraform</strong>, and managing robust Linux environments.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white font-bold text-xs font-mono shadow-lg shadow-[#0077B5]/25 transition-all hover:scale-105"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-aws-orange to-amber-600 hover:from-amber-500 hover:to-aws-orange text-slate-950 font-bold text-xs font-mono shadow-lg shadow-aws-orange/20 transition-all hover:scale-105"
              >
                <FileText className="w-4 h-4" />
                <span>ATS Resume</span>
              </button>

              <button
                onClick={() => scrollToSection('projects')}
                className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-850 text-slate-200 text-xs font-mono border border-white/[0.08] hover:border-white/20 transition-all"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs font-mono border border-white/[0.08] transition-all"
                title="Copy Email"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{personalInfo.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Badges */}
            <div className="pt-2 flex flex-wrap gap-2">
              {[
                { label: 'AWS ECS Fargate', icon: <Box className="w-3 h-3 text-aws-orange" /> },
                { label: 'Terraform IaC', icon: <Server className="w-3 h-3 text-purple-400" /> },
                { label: 'Docker Multi-stage', icon: <Layers className="w-3 h-3 text-cyan-400" /> },
                { label: 'Linux / Bash', icon: <ShieldCheck className="w-3 h-3 text-emerald-400" /> }
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 border border-white/[0.06] text-[11px] font-mono text-slate-300"
                >
                  {badge.icon}
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Live AWS Cloud Architecture Schematic (6 cols) */}
          <div className="lg:col-span-6">
            <SpotlightCard className="p-5 sm:p-6 shadow-2xl border-white/[0.12]">
              
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="text-xs text-slate-400 font-mono ml-2">
                    aws://ap-south-1/cloud-architecture
                  </span>
                </div>
                <button
                  onClick={handleSendPacket}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-aws-orange hover:bg-amber-500 text-slate-950 text-xs font-mono font-bold transition-all shadow-sm active:scale-95"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Send Packet</span>
                </button>
              </div>

              {/* Interactive Architecture Flow Diagram */}
              <div className="py-6 space-y-3">
                <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono">
                  
                  {/* Node 1: Client/Traffic */}
                  <div
                    onClick={() => setSelectedNode('alb')}
                    className={`p-2.5 rounded-xl cursor-pointer border transition-all ${
                      selectedNode === 'alb'
                        ? 'bg-slate-800 border-aws-orange text-aws-orange shadow-md shadow-aws-orange/10 scale-105'
                        : 'bg-slate-900/80 border-white/[0.06] text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <Cloud className="w-4 h-4 mx-auto mb-1 text-devops-teal" />
                    <div className="text-[10px] font-bold">ALB / Ingress</div>
                    <div className="text-[9px] text-slate-400 mt-0.5">Port 443</div>
                  </div>

                  {/* Node 2: ECS Fargate */}
                  <div
                    onClick={() => setSelectedNode('ecs')}
                    className={`p-2.5 rounded-xl cursor-pointer border transition-all ${
                      selectedNode === 'ecs'
                        ? 'bg-slate-800 border-aws-orange text-aws-orange shadow-md shadow-aws-orange/10 scale-105'
                        : 'bg-slate-900/80 border-white/[0.06] text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <Box className="w-4 h-4 mx-auto mb-1 text-aws-orange" />
                    <div className="text-[10px] font-bold">ECS Fargate</div>
                    <div className="text-[9px] text-emerald-400 mt-0.5">2 Tasks</div>
                  </div>

                  {/* Node 3: Storage */}
                  <div
                    onClick={() => setSelectedNode('s3')}
                    className={`p-2.5 rounded-xl cursor-pointer border transition-all ${
                      selectedNode === 's3'
                        ? 'bg-slate-800 border-aws-orange text-aws-orange shadow-md shadow-aws-orange/10 scale-105'
                        : 'bg-slate-900/80 border-white/[0.06] text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <Database className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                    <div className="text-[10px] font-bold">Amazon S3</div>
                    <div className="text-[9px] text-slate-400 mt-0.5">Backups</div>
                  </div>

                  {/* Node 4: Terraform */}
                  <div
                    onClick={() => setSelectedNode('terraform')}
                    className={`p-2.5 rounded-xl cursor-pointer border transition-all ${
                      selectedNode === 'terraform'
                        ? 'bg-slate-800 border-aws-orange text-aws-orange shadow-md shadow-aws-orange/10 scale-105'
                        : 'bg-slate-900/80 border-white/[0.06] text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <Server className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                    <div className="text-[10px] font-bold">Terraform</div>
                    <div className="text-[9px] text-slate-400 mt-0.5">State Lock</div>
                  </div>

                </div>

                {/* Packet Simulation Line */}
                <div className="relative w-full h-1.5 bg-slate-900 rounded-full overflow-hidden my-2">
                  <div
                    className={`h-full bg-gradient-to-r from-devops-teal via-aws-orange to-purple-500 rounded-full transition-all duration-1000 ${
                      packetActive ? 'w-full animate-pulse' : 'w-1/4'
                    }`}
                  ></div>
                </div>
              </div>

              {/* Node Inspector Detail Window */}
              <div className="p-4 rounded-xl bg-[#06090F] border border-white/[0.06] space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-aws-orange"></span>
                    {nodeDetails[selectedNode].title}
                  </span>
                  <span className="text-[10px] text-slate-500 uppercase">{selectedNode}</span>
                </div>

                <div className="text-[11px] text-devops-teal">
                  {nodeDetails[selectedNode].role}
                </div>

                <div className="text-[10px] text-slate-400">
                  {nodeDetails[selectedNode].metric}
                </div>

                <div className="pt-2 border-t border-white/[0.06] text-[10px] text-emerald-300 overflow-x-auto max-h-24">
                  <pre><code>{nodeDetails[selectedNode].code}</code></pre>
                </div>
              </div>

              {/* Status Footer */}
              <div className="pt-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-aws-orange" />
                  <span>Traffic Requests: <strong className="text-white">{requestCount}</strong></span>
                </span>
                <span className="text-emerald-400">AWS Region: ap-south-1</span>
              </div>

            </SpotlightCard>
          </div>

        </div>

      </div>
    </section>
  );
};
