import React, { useState } from 'react';
import { Box, Server, Terminal, Cloud, Cpu, CheckCircle2, ArrowUpRight, Play, RefreshCw, Zap, ShieldCheck } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';
import { GitHubIcon } from '../ui/Icons';
import { triggerConfetti } from '../../utils/helpers';

export const BentoGrid: React.FC = () => {
  const [terminalOutput, setTerminalOutput] = useState<string>("sharana@aws:~$ ready for command execution...");
  const [activeDockerTab, setActiveDockerTab] = useState<'dockerfile' | 'ecr' | 'fargate'>('fargate');
  const [iotPumpActive, setIotPumpActive] = useState(false);
  const [moistureLevel, setMoistureLevel] = useState(42);

  const handleRunCommand = (cmd: string) => {
    switch (cmd) {
      case 'skills':
        setTerminalOutput("AWS ECS, ECR, S3, EC2, Lambda, SES | Docker | Terraform | Linux | Bash");
        break;
      case 'terraform':
        setTerminalOutput("Terraform Plan: 4 to add, 0 to change, 0 to destroy. Infrastructure locked & synced.");
        break;
      case 'status':
        setTerminalOutput("AWS Cluster: OK (2/2 Tasks) | ALB Health: 200 OK | S3: Encrypted | SES: Verified");
        break;
    }
  };

  const handleTriggerIotPump = () => {
    setIotPumpActive(true);
    setMoistureLevel(68);
    triggerConfetti();
    setTimeout(() => setIotPumpActive(false), 2000);
  };

  return (
    <section id="projects" className="py-24 relative bg-[#07090E] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aws-orange/10 border border-aws-orange/25 text-aws-orange text-xs font-mono">
            <Zap className="w-3.5 h-3.5" />
            <span>Demonstrated Systems</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            DevOps & Cloud Architecture Showcase
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Interactive bento modules highlighting real-world container pipelines, Terraform IaC, and systems automation.
          </p>
        </div>

        {/* Bento Grid (2x2 / 3-col Responsive) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Tile 1: AWS ECS & Docker Container Deployment (8 cols) */}
          <SpotlightCard className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-aws-orange/10 text-aws-orange border border-aws-orange/20">
                    <Box className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      Dockerized Login App on AWS ECS Fargate
                    </h3>
                    <p className="text-xs font-mono text-devops-teal">
                      Container Orchestration & Elastic Container Registry (ECR)
                    </p>
                  </div>
                </div>

                <a
                  href="https://github.com/sharana-shetty/dockerized-login-ecs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-white/[0.08] transition-colors"
                >
                  <GitHubIcon className="w-3 h-3" />
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Containerized a full-stack login web application with multi-stage Docker builds to minimize attack surface area. Pushed versioned images to <strong className="text-white">Amazon ECR</strong> with automated scanning and orchestrated tasks on <strong className="text-white">AWS ECS Fargate</strong> with S3 static asset backups.
              </p>

              {/* Sub-tabs inside Tile 1 */}
              <div className="pt-2">
                <div className="flex gap-2 border-b border-white/[0.08] text-xs font-mono pb-2">
                  {[
                    { id: 'fargate', label: 'ECS Architecture' },
                    { id: 'dockerfile', label: 'Dockerfile (Multi-Stage)' },
                    { id: 'ecr', label: 'ECR Commands' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDockerTab(tab.id as any)}
                      className={`px-3 py-1 rounded-lg transition-colors ${
                        activeDockerTab === tab.id
                          ? 'bg-aws-orange text-slate-950 font-bold'
                          : 'bg-slate-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="mt-3 p-4 rounded-xl bg-[#06090F] border border-white/[0.06] font-mono text-xs text-emerald-300 overflow-x-auto max-h-36">
                  {activeDockerTab === 'fargate' && (
                    <div className="space-y-1">
                      <div>// AWS ECS Fargate Cluster: prod-auth-app</div>
                      <div>• Launch Type: FARGATE (Serverless Container Nodes)</div>
                      <div>• Load Balancer: Application Load Balancer (ALB HTTP/HTTPS)</div>
                      <div>• High Availability: 2 Multi-AZ Subnets with auto health check recovery</div>
                      <div>• Static Assets: Amazon S3 with Cache-Control headers</div>
                    </div>
                  )}

                  {activeDockerTab === 'dockerfile' && (
                    <pre><code>{`FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`}</code></pre>
                  )}

                  {activeDockerTab === 'ecr' && (
                    <pre><code>{`# Authenticate & Push to AWS ECR
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin 123456789.dkr.ecr.ap-south-1.amazonaws.com
docker tag login-app:latest 123456789.dkr.ecr.ap-south-1.amazonaws.com/login-app:v1.0
docker push 123456789.dkr.ecr.ap-south-1.amazonaws.com/login-app:v1.0`}</code></pre>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
              {['AWS ECS', 'Docker', 'Amazon ECR', 'Amazon S3', 'ALB Ingress'].map((t, i) => (
                <span key={i} className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/[0.04]">
                  {t}
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* Tile 2: Terraform Infrastructure as Code (4 cols) */}
          <SpotlightCard className="md:col-span-4 p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 w-fit">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Multi-Tier AWS IaC (Terraform)
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Automated multi-tier VPC provisioning with public/private subnets, Route Tables, Internet Gateways, and least-privilege IAM security policies.
              </p>

              <div className="p-3 rounded-xl bg-slate-950 border border-white/[0.06] space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between text-slate-400">
                  <span>State Backend:</span>
                  <span className="text-amber-400">s3://tf-state-prod</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>VPC Topology:</span>
                  <span className="text-cyan-400">10.0.0.0/16 Multi-AZ</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Security Groups:</span>
                  <span className="text-emerald-400">Least Privilege (22/80/443)</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex flex-wrap gap-1.5">
              {['Terraform', 'AWS VPC', 'AWS EC2', 'IAM'].map((t, i) => (
                <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/[0.04]">
                  {t}
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* Tile 3: Linux & DevOps Interactive Terminal (4 cols) */}
          <SpotlightCard className="md:col-span-4 p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Linux Systems & Shell CLI
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Linux system administration across Ubuntu & CentOS, automating recurring cron routines, and system monitoring.
              </p>

              {/* Quick CLI Trigger buttons */}
              <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                {['skills', 'terraform', 'status'].map((c) => (
                  <button
                    key={c}
                    onClick={() => handleRunCommand(c)}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-devops-teal border border-white/[0.06]"
                  >
                    $ {c}
                  </button>
                ))}
              </div>

              {/* Terminal Screen */}
              <div className="p-3 rounded-xl bg-[#06090F] border border-white/[0.06] font-mono text-[11px] text-emerald-400 leading-relaxed min-h-[64px]">
                {terminalOutput}
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex flex-wrap gap-1.5">
              {['Ubuntu Linux', 'CentOS', 'Bash Scripts', 'Cron'].map((t, i) => (
                <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/[0.04]">
                  {t}
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* Tile 4: IoT Smart Vertical Farming Telemetry (8 cols) */}
          <SpotlightCard className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      IoT Smart Vertical Farming & Telemetry Pipeline
                    </h3>
                    <p className="text-xs font-mono text-devops-teal">
                      Edge Microcontroller Telemetry & Automated Irrigation
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-900 text-emerald-400 border border-emerald-500/30">
                  AgriTech IoT
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Engineered an IoT automation system reading live sensor telemetry (soil moisture, temperature, humidity) and executing closed-loop automated irrigation pumps with cloud anomaly alerting.
              </p>

              {/* Interactive Telemetry Dashboard */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/[0.06] space-y-1">
                  <span className="text-slate-400 text-[10px]">Soil Moisture</span>
                  <div className="text-base font-bold text-cyan-400">{moistureLevel}% (Optimal)</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/[0.06] space-y-1">
                  <span className="text-slate-400 text-[10px]">Water Savings</span>
                  <div className="text-base font-bold text-emerald-400">~40% Conserved</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/[0.06] flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 text-[10px]">Pump Status</span>
                    <div className="text-xs font-bold text-white">{iotPumpActive ? 'ACTIVE (Pumping)' : 'IDLE (Auto)'}</div>
                  </div>
                  <button
                    onClick={handleTriggerIotPump}
                    className="px-2.5 py-1 rounded-lg bg-aws-orange hover:bg-amber-500 text-slate-950 text-[11px] font-bold"
                  >
                    Trigger
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
              {['Microcontrollers', 'IoT Sensors', 'Embedded Java/C', 'Cloud Telemetry'].map((t, i) => (
                <span key={i} className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/[0.04]">
                  {t}
                </span>
              ))}
            </div>
          </SpotlightCard>

        </div>

      </div>
    </section>
  );
};
