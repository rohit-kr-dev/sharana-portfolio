import React, { useState } from 'react';
import { Cloud, Box, Server, Database, ArrowRight, ShieldCheck, Mail, Cpu, Check, Terminal, Layers, RefreshCw } from 'lucide-react';

export const Architecture: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ecs' | 'terraform' | 'ses' | 'iot'>('ecs');
  const [selectedNode, setSelectedNode] = useState<string | null>('ecs-tasks');

  const architectures = {
    ecs: {
      title: "AWS ECS Containerized Deployment Pipeline",
      subtitle: "Production-grade microservices deployment on AWS ECS with Docker & ECR",
      nodes: [
        {
          id: 'dev-docker',
          title: 'Docker Build',
          service: 'Local / CI',
          icon: <Box className="w-5 h-5 text-cyan-400" />,
          details: 'Multi-stage Dockerfile builds optimized, minimal container images with hardened security and zero unneeded build tools.',
          code: `FROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html\nEXPOSE 80\nCMD ["nginx", "-g", "daemon off;"]`
        },
        {
          id: 'aws-ecr',
          title: 'Amazon ECR',
          service: 'Elastic Container Registry',
          icon: <RefreshCw className="w-5 h-5 text-amber-400" />,
          details: 'Secure container image repository with vulnerability scanning, automated tagging, and IAM authorization policies.',
          code: `# Authenticate & Push to AWS ECR\naws ecr get-login-password --region ap-south-1 | \\\n  docker login --username AWS --password-stdin 123456789012.dkr.ecr.ap-south-1.amazonaws.com\n\ndocker tag sharana-app:latest 123456789012.dkr.ecr.ap-south-1.amazonaws.com/sharana-app:v1.0\ndocker push 123456789012.dkr.ecr.ap-south-1.amazonaws.com/sharana-app:v1.0`
        },
        {
          id: 'ecs-tasks',
          title: 'AWS ECS Fargate',
          service: 'Elastic Container Service',
          icon: <Cloud className="w-5 h-5 text-aws-orange" />,
          details: 'Serverless container orchestration running Docker task definitions with automated health checks, autoscaling, and zero-downtime rolling updates.',
          code: `resource "aws_ecs_task_definition" "app" {\n  family                   = "sharana-login-app"\n  network_mode             = "awsvpc"\n  requires_compatibilities = ["FARGATE"]\n  cpu                      = "256"\n  memory                   = "512"\n  container_definitions    = jsonencode([{\n    name      = "app"\n    image     = "\${aws_ecr_repository.app.repository_url}:v1.0"\n    essential = true\n    portMappings = [{ containerPort = 80 }]\n  }])\n}`
        },
        {
          id: 'aws-s3',
          title: 'Amazon S3',
          service: 'Asset & Backup Storage',
          icon: <Database className="w-5 h-5 text-emerald-400" />,
          details: 'Encrypted S3 bucket configured for static web assets, image uploads, and automated daily backup lifecycle rules.',
          code: `resource "aws_s3_bucket" "assets" {\n  bucket = "sharana-app-static-assets"\n}\n\nresource "aws_s3_bucket_lifecycle_configuration" "assets_rule" {\n  bucket = aws_s3_bucket.assets.id\n  rule {\n    id     = "archive-old-backups"\n    status = "Enabled"\n    transition {\n      days          = 30\n      storage_class = "GLACIER"\n    }\n  }\n}`
        }
      ]
    },
    terraform: {
      title: "Automated Multi-Tier AWS Infrastructure via Terraform",
      subtitle: "Reproducible Infrastructure as Code provisioning for VPC, EC2 & Security",
      nodes: [
        {
          id: 'tf-vpc',
          title: 'AWS VPC Architecture',
          service: 'Networking Topology',
          icon: <Layers className="w-5 h-5 text-cyan-400" />,
          details: 'Custom VPC featuring public/private subnets across multiple Availability Zones, Internet Gateways, and Route Tables.',
          code: `resource "aws_vpc" "main" {\n  cidr_block           = "10.0.0.0/16"\n  enable_dns_hostnames = true\n  enable_dns_support   = true\n  tags = {\n    Name = "sharana-prod-vpc"\n  }\n}`
        },
        {
          id: 'tf-sec',
          title: 'Security Groups & IAM',
          service: 'Cloud Security Policy',
          icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
          details: 'Granular security groups restricting port 22/80/443 with least-privilege IAM roles and instance profiles.',
          code: `resource "aws_security_group" "web_sg" {\n  name   = "sharana-web-sg"\n  vpc_id = aws_vpc.main.id\n\n  ingress {\n    from_port   = 443\n    to_port     = 443\n    protocol    = "tcp"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n  egress {\n    from_port   = 0\n    to_port     = 0\n    protocol    = "-1"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n}`
        },
        {
          id: 'tf-ec2',
          title: 'AWS EC2 & VPS Compute',
          service: 'Compute Instances',
          icon: <Server className="w-5 h-5 text-purple-400" />,
          details: 'Linux EC2 compute nodes with automated UserData bootstrapping, storage volume provisioning, and CloudWatch agent metrics.',
          code: `resource "aws_instance" "web_server" {\n  ami           = "ami-03f4878e83d3e318f" # Ubuntu 22.04\n  instance_type = "t3.micro"\n  subnet_id     = aws_subnet.public.id\n  vpc_security_group_ids = [aws_security_group.web_sg.id]\n  user_data = <<-EOF\n              #!/bin/bash\n              apt-get update -y\n              apt-get install -y docker.io\n              systemctl start docker\n              EOF\n}`
        }
      ]
    },
    ses: {
      title: "Event-Driven Notification Architecture (SES + Lambda)",
      subtitle: "Automated transactional email notifications and alerts",
      nodes: [
        {
          id: 'ses-s3-trigger',
          title: 'S3 Event Trigger',
          service: 'Object Lifecycle Event',
          icon: <Database className="w-5 h-5 text-emerald-400" />,
          details: 'Monitors specific S3 prefixes and emits asynchronous JSON event payloads upon critical object creation or backup completion.',
          code: `resource "aws_s3_bucket_notification" "bucket_notify" {\n  bucket = aws_s3_bucket.assets.id\n  lambda_function {\n    lambda_function_arn = aws_lambda_function.emailer.arn\n    events              = ["s3:ObjectCreated:*"]\n  }\n}`
        },
        {
          id: 'ses-lambda',
          title: 'AWS Lambda Handler',
          service: 'Serverless Execution',
          icon: <Cpu className="w-5 h-5 text-amber-400" />,
          details: 'Lightweight Python/Node handler parses event payloads and triggers Amazon Simple Email Service API.',
          code: `import boto3\nses = boto3.client('ses', region_name='ap-south-1')\n\ndef lambda_handler(event, context):\n    ses.send_email(\n        Source='alerts@sharana.dev',\n        Destination={'ToAddresses': ['sharana.bs98@gmail.com']},\n        Message={\n            'Subject': {'Data': 'AWS Infrastructure State Alert'},\n            'Body': {'Text': {'Data': f"Automated S3 state change detected: {event}"}}\n        }\n    )`
        },
        {
          id: 'ses-dispatch',
          title: 'Amazon SES',
          service: 'Simple Email Service',
          icon: <Mail className="w-5 h-5 text-aws-orange" />,
          details: 'High-deliverability transactional email service with DKIM/SPF domain verification and bounce monitoring.',
          code: `# AWS SES Domain & Identity Config\naws ses verify-email-identity --email-address sharana.bs98@gmail.com\naws ses get-send-quota`
        }
      ]
    },
    iot: {
      title: "IoT Vertical Farming Telemetry & Automation Pipeline",
      subtitle: "Edge sensor monitoring and automated cloud control for agriculture",
      nodes: [
        {
          id: 'iot-sensors',
          title: 'Edge Microcontroller & Sensors',
          service: 'Hardware Node',
          icon: <Cpu className="w-5 h-5 text-emerald-400" />,
          details: 'Collects real-time soil moisture, ambient humidity, temperature, and light intensity at regular intervals.',
          code: `// Sensor Reading & Threshold Check\nint moisture = analogRead(MOISTURE_PIN);\nfloat temp = dht.readTemperature();\n\nif (moisture < DRY_THRESHOLD) {\n  digitalWrite(WATER_PUMP_PIN, HIGH); // Auto-trigger irrigation\n}`
        },
        {
          id: 'iot-telemetry',
          title: 'Cloud Telemetry Stream',
          service: 'Real-Time Ingestion',
          icon: <Cloud className="w-5 h-5 text-cyan-400" />,
          details: 'Transmits JSON telemetry packets over lightweight MQTT/HTTPS endpoints for analytics and alerting.',
          code: `{\n  "device_id": "vertical-farm-01",\n  "moisture_pct": 34.2,\n  "temp_c": 26.5,\n  "humidity_pct": 65.0,\n  "pump_status": "ACTIVE"\n}`
        },
        {
          id: 'iot-control',
          title: 'Automated Actuators',
          service: 'Control Automation',
          icon: <Box className="w-5 h-5 text-aws-orange" />,
          details: 'Closed-loop irrigation pumps and climate LED controllers ensuring 40% water savings and continuous optimal yield.',
          code: `# Automated Water & Light Automation Matrix\n- Pump runtime: 45s cycle on low threshold\n- Automated night-cycle LED activation\n- Anomaly alerts sent via automated webhooks`
        }
      ]
    }
  };

  const currentArch = architectures[activeTab];
  const currentNode = currentArch.nodes.find(n => n.id === selectedNode) || currentArch.nodes[0];

  return (
    <section id="architecture" className="py-24 relative bg-[#090D15] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-aws-orange/10 border border-aws-orange/30 text-aws-orange text-xs font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>Interactive DevOps Systems</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Cloud Architecture & Deployment Blueprints
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Explore live interactive architecture pipelines deployed and managed using AWS, Docker, and Terraform.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {[
            { id: 'ecs', label: 'AWS ECS & Docker', icon: <Box className="w-4 h-4" /> },
            { id: 'terraform', label: 'Terraform IaC', icon: <Server className="w-4 h-4" /> },
            { id: 'ses', label: 'Serverless SES Alerting', icon: <Mail className="w-4 h-4" /> },
            { id: 'iot', label: 'IoT Smart Automation', icon: <Cpu className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setSelectedNode(architectures[tab.id as keyof typeof architectures].nodes[0].id);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-aws-orange text-slate-950 font-bold shadow-lg shadow-aws-orange/20 scale-[1.02]'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Interactive Diagram Canvas + Deep Dive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Architecture Pipeline Flow Visualizer */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white font-mono">
                    {currentArch.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {currentArch.subtitle}
                  </p>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-800 text-aws-orange border border-aws-orange/30">
                  Interactive Node Flow
                </span>
              </div>

              {/* Node Sequence */}
              <div className="space-y-4">
                {currentArch.nodes.map((node, index) => {
                  const isSelected = selectedNode === node.id || (!selectedNode && index === 0);
                  return (
                    <div key={node.id} className="relative">
                      <div
                        onClick={() => setSelectedNode(node.id)}
                        className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all border ${
                          isSelected
                            ? 'bg-slate-800/90 border-aws-orange shadow-lg shadow-aws-orange/15 scale-[1.01]'
                            : 'bg-slate-900/60 border-white/10 hover:border-white/20 hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-2.5 rounded-xl ${
                            isSelected ? 'bg-aws-orange/20 text-aws-orange' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {node.icon}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-aws-orange font-bold">
                                Step 0{index + 1}
                              </span>
                              <span className="text-sm font-bold text-white">
                                {node.title}
                              </span>
                            </div>
                            <span className="text-xs text-slate-400 font-mono">
                              {node.service}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-mono px-2 py-1 rounded ${
                            isSelected ? 'bg-aws-orange text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {isSelected ? 'Viewing Code' : 'Inspect'}
                          </span>
                        </div>
                      </div>

                      {/* Connecting Line */}
                      {index < currentArch.nodes.length - 1 && (
                        <div className="w-0.5 h-4 bg-gradient-to-b from-aws-orange/60 to-slate-700 mx-auto my-1"></div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>⚡ Click any component above to inspect AWS configuration</span>
                <span className="text-emerald-400">Status: Verified Deployment</span>
              </div>
            </div>
          </div>

          {/* Node Code & Architecture Inspector */}
          <div className="lg:col-span-5">
            <div className="terminal-window rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              
              {/* Terminal Header */}
              <div className="bg-[#0F1420] px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="text-xs text-slate-400 font-mono ml-2">
                    {currentNode.id}.tf / snippet
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-aws-orange font-mono">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>AWS DevOps Blueprint</span>
                </div>
              </div>

              {/* Node Details */}
              <div className="p-5 border-b border-white/10 bg-slate-900/40">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <span>{currentNode.title}</span>
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {currentNode.details}
                </p>
              </div>

              {/* Code Block with Syntax Highlighting */}
              <div className="p-4 bg-[#070B12] overflow-x-auto">
                <pre className="text-xs font-mono text-emerald-300 leading-relaxed">
                  <code>{currentNode.code}</code>
                </pre>
              </div>

              {/* Terminal Footer */}
              <div className="px-4 py-2.5 bg-[#0D121D] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Infrastructure as Code • Verified</span>
                <span className="text-aws-orange">AWS Region: ap-south-1</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
