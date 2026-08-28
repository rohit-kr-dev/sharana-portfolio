import React, { useState } from 'react';
import { Play, CheckCircle2, RefreshCw, Terminal, Cloud, ShieldCheck, Box, Server, Check, ArrowRight } from 'lucide-react';
import { triggerConfetti } from '../../utils/helpers';

export const PipelineSimulator: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [logs, setLogs] = useState<string[]>([
    "Ready to trigger automated AWS ECS deployment pipeline. Click 'Trigger Deployment' to simulate."
  ]);

  const pipelineSteps = [
    {
      id: 1,
      name: "Source & Git Push",
      cmd: "git push origin main",
      desc: "Triggers webhook, runs linting, verifies commit signature.",
      icon: <Terminal className="w-4 h-4 text-devops-teal" />
    },
    {
      id: 2,
      name: "Docker Multi-stage Build",
      cmd: "docker build -t sharana-login-app:v1.0 .",
      desc: "Compiles lightweight Alpine container image with minimal attack surface.",
      icon: <Box className="w-4 h-4 text-cyan-400" />
    },
    {
      id: 3,
      name: "Amazon ECR Security & Push",
      cmd: "docker push 123456789.dkr.ecr.ap-south-1.amazonaws.com/app:v1.0",
      desc: "Scans for CVE vulnerabilities (0 Critical / 0 High) and tags artifact.",
      icon: <ShieldCheck className="w-4 h-4 text-amber-400" />
    },
    {
      id: 4,
      name: "Terraform IaC Validation",
      cmd: "terraform apply -auto-approve",
      desc: "Verifies state lock on S3 backend; ensures zero-drift cloud topology.",
      icon: <Server className="w-4 h-4 text-purple-400" />
    },
    {
      id: 5,
      name: "AWS ECS Rolling Deployment",
      cmd: "aws ecs update-service --cluster prod --service login-app --force-new-deployment",
      desc: "Fargate spawns new task definition, passes ALB health checks (HTTP 200 OK).",
      icon: <Cloud className="w-4 h-4 text-emerald-400" />
    }
  ];

  const runPipeline = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(1);
    setLogs(["[PIPELINE START] Initializing automated AWS CI/CD pipeline..."]);

    const stepDelays = [1000, 2200, 3600, 5000, 6500];

    stepDelays.forEach((delay, index) => {
      setTimeout(() => {
        const stepNum = index + 1;
        setCurrentStep(stepNum);

        const stepLogMap: Record<number, string> = {
          1: "[STEP 1/5] ✓ Git commit validated. Branch: main (Commit: 8e2f91a) - 0 lint errors.",
          2: "[STEP 2/5] ✓ Docker multi-stage build completed in 4.2s. Final image size: 28.4 MB.",
          3: "[STEP 3/5] ✓ AWS ECR security scan completed: 0 CVEs detected. Image pushed to ap-south-1.",
          4: "[STEP 4/5] ✓ Terraform state synchronized. Infrastructure as Code immutable & verified.",
          5: "[STEP 5/5] ✓ AWS ECS Fargate tasks healthy (2/2 running). ALB Target Group response: 200 OK."
        };

        setLogs((prev) => [...prev, stepLogMap[stepNum]]);

        if (stepNum === 5) {
          setTimeout(() => {
            setIsRunning(false);
            setLogs((prev) => [...prev, "🎉 [SUCCESS] Deployment complete! Application live on AWS ECS Fargate with 99.9% uptime."]);
            triggerConfetti();
          }, 800);
        }
      }, delay);
    });
  };

  return (
    <section id="pipeline-simulator" className="py-20 relative bg-[#090D16] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-aws-orange/10 border border-aws-orange/30 text-aws-orange text-xs font-mono">
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            <span>Interactive Live Simulation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AWS CI/CD & Deployment Pipeline Simulator
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Experience how Sharana structures automated container builds, security scans, Terraform state locks, and ECS Fargate deployments.
          </p>
        </div>

        {/* Simulator Dashboard Container */}
        <div className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
          
          {/* Header Bar */}
          <div className="bg-[#0F1523] px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-sm font-bold text-white font-mono">
                pipeline-runner: sharana/aws-ecs-production
              </span>
            </div>

            <button
              onClick={runPipeline}
              disabled={isRunning}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-mono font-bold transition-all shadow-md ${
                isRunning
                  ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                  : 'bg-aws-orange hover:bg-amber-500 text-slate-950 hover:scale-105 shadow-aws-orange/20'
              }`}
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Pipeline Executing ({currentStep}/5)...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Trigger Automated Deployment</span>
                </>
              )}
            </button>
          </div>

          {/* Stepper Pipeline Flow */}
          <div className="p-6 sm:p-8 bg-[#0B0F18] border-b border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {pipelineSteps.map((step) => {
                const isCompleted = currentStep > step.id || (currentStep === 5 && !isRunning && logs.length > 5);
                const isCurrent = currentStep === step.id && isRunning;
                
                return (
                  <div
                    key={step.id}
                    className={`p-4 rounded-xl border transition-all ${
                      isCurrent
                        ? 'bg-slate-800 border-aws-orange shadow-lg shadow-aws-orange/15 scale-[1.02]'
                        : isCompleted
                        ? 'bg-slate-900/90 border-emerald-500/40 text-emerald-400'
                        : 'bg-slate-950/60 border-white/5 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-1.5 rounded-lg bg-slate-800">
                        {step.icon}
                      </div>
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isCurrent ? (
                        <RefreshCw className="w-4 h-4 text-aws-orange animate-spin" />
                      ) : (
                        <span className="text-[10px] font-mono text-slate-500">#{step.id}</span>
                      )}
                    </div>

                    <div className="text-xs font-bold text-white truncate">
                      {step.name}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 truncate mt-1">
                      {step.cmd}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real-time Streaming Logs Window */}
          <div className="p-6 bg-[#06090F] font-mono text-xs space-y-2">
            <div className="text-slate-500 text-[11px] flex items-center justify-between pb-2 border-b border-white/5">
              <span>DEPLOYMENT EXECUTION LOGS</span>
              <span className="text-emerald-400">AWS Fargate • ap-south-1</span>
            </div>

            <div className="space-y-1.5 min-h-[140px] max-h-[220px] overflow-y-auto">
              {logs.map((log, idx) => (
                <div 
                  key={idx} 
                  className={`leading-relaxed animate-fadeIn ${
                    log.includes('🎉')
                      ? 'text-amber-300 font-bold bg-amber-950/30 p-2 rounded-lg border border-amber-500/30'
                      : log.includes('✓')
                      ? 'text-emerald-300'
                      : 'text-slate-400'
                  }`}
                >
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
