import React from 'react';
import { X, Printer, Mail, Phone, MapPin, Copy } from 'lucide-react';
import { personalInfo } from '../../data/sharanaData';
import { copyToClipboard, triggerConfetti } from '../../utils/helpers';
import { LinkedInIcon } from '../ui/Icons';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, onShowToast }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyTextResume = async () => {
    const textResume = `SHARANA
AWS DevOps Engineer
+91-8904980441 | sharana.bs98@gmail.com | Bengaluru, India | linkedin.com/in/sharana-shetty

PROFILE
Aspiring AWS DevOps Engineer with hands-on experience in cloud infrastructure, containerization, and automation. Skilled in deploying and managing applications using AWS, Docker, and Terraform. Strong foundation in Linux, shell scripting, and microservices deployment. Interested in building scalable cloud-native applications and Infrastructure as Code.

EDUCATION
Yenepoya Institute of Technology (2022 – 2025)
B.E. Information Science and Engineering | CGPA: 7.0

PROFESSIONAL EXPERIENCE
DevOps Engineer (Intern) | Spanetdoor Private Limited, Bengaluru (Jan 2025 – Jan 2026)
- Deployed containerized applications using Docker on AWS ECS
- Managed container images using AWS ECR
- Created infrastructure using Terraform on AWS
- Managed AWS EC2 instances and VPS servers
- Used AWS S3 for storage and backups
- Configured AWS SES for sending emails

AWS Cloud Intern | National Skill Development Corporation (NSDC), Moodbidri (Jul 2024 – Oct 2024)
- Gained hands-on experience with AWS EC2, S3, and Lambda
- Practiced infrastructure provisioning using Terraform
- Learned AWS monitoring and cost management basics
- Completed guided labs on deploying cloud-based applications

TECHNICAL SKILLS
Cloud: AWS (EC2, S3, ECS, ECR, SES, Lambda)
DevOps Tools: Docker, Terraform
Operating System: Linux
Scripting: Shell Scripting
Other: Git, CI/CD Concepts, Microservices Architecture

PROJECTS
Dockerized Login Application Deployment
- Built a simple login web application
- Containerized the application using Docker
- Deployed the application on AWS ECS
- Used AWS S3 for storage and static files

COURSES & ACHIEVEMENTS
- IIT Bombay Spoken Tutorial – Java (2022)
- IoT Based Vertical Farming Project
- Full Stack Web Development Internship – Grow for Tech, Bangalore
`;

    await copyToClipboard(textResume);
    triggerConfetti();
    onShowToast('Plaintext resume copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      
      {/* Modal Card */}
      <div 
        className="w-full max-w-4xl bg-slate-900 border border-white/20 rounded-2xl shadow-2xl overflow-hidden my-auto animate-scaleUp max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Toolbar (Non-printable) */}
        <div className="no-print bg-[#0F1420] px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-sm font-bold text-white font-mono">
              Sharana_DevOps_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyTextResume}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-white/10 transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-devops-teal" />
              <span>Copy Text</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-aws-orange hover:bg-amber-500 text-slate-950 font-bold text-xs shadow-md transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Sheet */}
        <div className="p-6 sm:p-12 overflow-y-auto bg-white text-slate-900 font-sans leading-relaxed selection:bg-amber-200 selection:text-black">
          
          {/* Header */}
          <div className="text-center pb-6 border-b border-slate-300 space-y-2">
            <h1 className="text-3xl font-extrabold tracking-wide uppercase text-slate-900">
              SHARANA
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-700 font-medium">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-600" />
                {personalInfo.phone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-600" />
                {personalInfo.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-600" />
                Bengaluru, India
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <LinkedInIcon className="w-3 h-3 text-blue-600" />
                linkedin.com/in/sharana-shetty
              </span>
            </div>
          </div>

          {/* Profile */}
          <div className="pt-6 space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
              Profile
            </h2>
            <p className="text-xs text-slate-800 leading-relaxed text-justify">
              Aspiring AWS DevOps Engineer with hands-on experience in cloud infrastructure, containerization, and automation. Skilled in deploying and managing applications using AWS, Docker, and Terraform. Strong foundation in Linux, shell scripting, and microservices deployment. Interested in building scalable cloud-native applications and Infrastructure as Code.
            </p>
          </div>

          {/* Education */}
          <div className="pt-6 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
              Education
            </h2>
            <div className="flex justify-between items-baseline text-xs">
              <div>
                <strong className="font-bold text-slate-900">Yenepoya Institute of Technology</strong>
                <div className="text-slate-700 italic">B.E. Information Science and Engineering</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-slate-800">2022 – 2025</div>
                <div className="text-slate-700 font-medium">CGPA: 7.0</div>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="pt-6 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
              Professional Experience
            </h2>

            {/* Spanetdoor */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-baseline text-xs">
                <div>
                  <strong className="font-bold text-slate-900">DevOps Engineer (Intern)</strong>
                  <div className="text-slate-700 italic">Spanetdoor Private Limited</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-800">Bengaluru</div>
                  <div className="text-slate-600 italic">Jan 2025 – Jan 2026</div>
                </div>
              </div>
              <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-1">
                <li>Deployed containerized applications using Docker on AWS ECS</li>
                <li>Managed container images using AWS ECR</li>
                <li>Created infrastructure using Terraform on AWS</li>
                <li>Managed AWS EC2 instances and VPS servers</li>
                <li>Used AWS S3 for storage and backups</li>
                <li>Configured AWS SES for sending emails</li>
              </ul>
            </div>
          </div>

          {/* Internship */}
          <div className="pt-6 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
              Internship
            </h2>
            <div className="space-y-1.5">
              <div className="flex justify-between items-baseline text-xs">
                <div>
                  <strong className="font-bold text-slate-900">AWS Cloud Intern</strong>
                  <div className="text-slate-700 italic">National Skill Development Corporation (NSDC)</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-800">Moodbidri</div>
                  <div className="text-slate-600 italic">Jul 2024 – Oct 2024</div>
                </div>
              </div>
              <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-1">
                <li>Gained hands-on experience with AWS EC2, S3, and Lambda</li>
                <li>Practiced infrastructure provisioning using Terraform</li>
                <li>Learned AWS monitoring and cost management basics</li>
                <li>Completed guided labs on deploying cloud-based applications</li>
              </ul>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="pt-6 space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
              Technical Skills
            </h2>
            <div className="text-xs text-slate-800 space-y-1 pt-1">
              <div><strong className="font-semibold text-slate-900">Cloud:</strong> AWS (EC2, S3, ECS, ECR, SES, Lambda)</div>
              <div><strong className="font-semibold text-slate-900">DevOps Tools:</strong> Docker, Terraform</div>
              <div><strong className="font-semibold text-slate-900">Operating System:</strong> Linux</div>
              <div><strong className="font-semibold text-slate-900">Scripting:</strong> Shell Scripting</div>
              <div><strong className="font-semibold text-slate-900">Other:</strong> Git, CI/CD Concepts, Microservices Architecture</div>
            </div>
          </div>

          {/* Projects */}
          <div className="pt-6 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
              Projects
            </h2>
            <div className="space-y-1.5">
              <strong className="text-xs font-bold text-slate-900">Dockerized Login Application Deployment</strong>
              <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-1">
                <li>Built a simple login web application</li>
                <li>Containerized the application using Docker</li>
                <li>Deployed the application on AWS ECS</li>
                <li>Used AWS S3 for storage and static files</li>
              </ul>
            </div>
          </div>

          {/* Courses & Achievements */}
          <div className="pt-6 space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
              Courses & Achievements
            </h2>
            <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-1">
              <li>IIT Bombay Spoken Tutorial – Java (2022)</li>
              <li>IoT Based Vertical Farming Project</li>
              <li>Full Stack Web Development Internship – Grow for Tech, Bangalore</li>
            </ul>
          </div>

        </div>

      </div>
      <div className="fixed inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
};
