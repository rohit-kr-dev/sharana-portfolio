import { PersonalInfo, ExperienceItem, EducationItem, SkillCategory, Project, CertificationItem } from '../types/portfolio';

export const personalInfo: PersonalInfo = {
  name: "Sharana",
  role: "AWS DevOps Engineer",
  titles: [
    "AWS DevOps Engineer",
    "Cloud Infrastructure Specialist",
    "Terraform & IaC Practitioner",
    "Docker & ECS Container Specialist",
    "Linux Systems & Automation Engineer"
  ],
  tagline: "Building scalable cloud-native applications, automated container pipelines, and robust Infrastructure as Code on AWS.",
  bio: [
    "Aspiring AWS DevOps Engineer with hands-on experience in cloud infrastructure, containerization, and automation. Skilled in deploying and managing applications using AWS, Docker, and Terraform.",
    "Strong foundation in Linux environments, Bash shell scripting, and microservices architecture. Passionate about designing highly available, secure, and cost-effective cloud solutions with automated CI/CD workflows."
  ],
  email: "sharana.bs98@gmail.com",
  phone: "+91-8904980441",
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/sharana-shetty-565863331/",
  github: "https://github.com/sharana-shetty",
  availability: "Available for Immediate Joining / Short Notice",
  recruiterSummary: {
    headline: "AWS DevOps & Cloud Infrastructure Engineer",
    targetRoles: [
      "AWS DevOps Engineer",
      "Cloud Infrastructure Engineer",
      "Junior Site Reliability Engineer (SRE)",
      "Linux Systems Administrator"
    ],
    experienceLevel: "Entry-to-Associate (1+ Year Hands-on Enterprise Internships)",
    locationPreferences: "Bengaluru, India (Open to On-site, Hybrid, Remote & Relocation)",
    noticePeriod: "Immediate / 15 Days",
    topSkills: [
      "AWS ECS & ECR Containerization",
      "Terraform Infrastructure as Code",
      "Amazon S3 & Lifecycle Backup Policies",
      "Amazon SES Transactional Emailing",
      "Linux Server Administration & Bash",
      "Docker Multi-stage Image Hardening"
    ],
    keyDifferentiators: [
      "Production ECS Deployment: Experience deploying Dockerized web apps on AWS ECS Fargate and managing images with ECR.",
      "IaC Reproducibility: Built automated AWS VPCs, EC2 instances, and security groups with Terraform.",
      "Reliability & Cost Awareness: Practiced CloudWatch monitoring, S3 tiering, and cost optimization labs at NSDC.",
      "Technical Versatility: B.E. in Information Science with IIT Bombay Java certification and IoT embedded systems experience."
    ]
  },
  metrics: [
    { label: "Cloud Services", value: "8+", description: "Hands-on AWS Services (ECS, ECR, S3, EC2, Lambda, SES, CloudWatch, VPC)" },
    { label: "Container Deployments", value: "100%", description: "Dockerized microservices on AWS ECS Fargate & EC2" },
    { label: "IaC Automations", value: "Multi-Tier", description: "Modular Terraform scripts for reproducible infrastructure" },
    { label: "OS & Scripting", value: "Linux / Bash", description: "Deep Linux administration & automated shell workflows" }
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    title: "AWS Cloud Services",
    iconName: "Cloud",
    skills: [
      { name: "AWS ECS (Elastic Container Service)", level: 90, category: "Cloud", badge: "ECS Fargate", isPrimary: true },
      { name: "AWS ECR (Elastic Container Registry)", level: 92, category: "Cloud", badge: "Image Registry", isPrimary: true },
      { name: "AWS S3 (Simple Storage Service)", level: 95, category: "Cloud", badge: "Storage & Backups", isPrimary: true },
      { name: "AWS EC2 & VPS Management", level: 92, category: "Cloud", badge: "Compute Instances", isPrimary: true },
      { name: "AWS Lambda", level: 85, category: "Cloud", badge: "Serverless", isPrimary: true },
      { name: "AWS SES (Simple Email Service)", level: 88, category: "Cloud", badge: "Email Routing", isPrimary: true },
      { name: "AWS CloudWatch & Monitoring", level: 82, category: "Cloud", badge: "Metrics & Logs" },
      { name: "AWS VPC & Security Groups", level: 85, category: "Cloud", badge: "Networking" }
    ]
  },
  {
    title: "DevOps & Infrastructure as Code",
    iconName: "Cpu",
    skills: [
      { name: "Docker & Containerization", level: 94, category: "DevOps", badge: "Multi-stage Builds", isPrimary: true },
      { name: "Terraform (IaC)", level: 90, category: "DevOps", badge: "State & Modules", isPrimary: true },
      { name: "CI/CD Pipeline Concepts", level: 86, category: "DevOps", badge: "Automated Deployments", isPrimary: true },
      { name: "Git & Version Control", level: 90, category: "DevOps", badge: "Branching & PRs", isPrimary: true },
      { name: "Microservices Architecture", level: 88, category: "DevOps", badge: "Decoupled Systems" }
    ]
  },
  {
    title: "Systems & Scripting",
    iconName: "Terminal",
    skills: [
      { name: "Linux System Administration", level: 92, category: "Systems", badge: "Ubuntu / CentOS", isPrimary: true },
      { name: "Bash / Shell Scripting", level: 90, category: "Systems", badge: "Automation Scripts", isPrimary: true },
      { name: "Java Fundamentals", level: 80, category: "Programming", badge: "IIT Bombay Certified" },
      { name: "Full Stack Web Basics", level: 82, category: "Web", badge: "Frontend & Backend" }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "spanetdoor",
    role: "DevOps Engineer (Intern)",
    company: "Spanetdoor Private Limited",
    location: "Bengaluru, Karnataka, India",
    period: "Jan 2025 – Jan 2026",
    type: "Internship",
    bullets: [
      "Architected and deployed containerized multi-tier web applications using Docker on AWS Elastic Container Service (ECS).",
      "Streamlined Docker container image storage, lifecycle policies, and vulnerability scanning utilizing AWS Elastic Container Registry (ECR).",
      "Created, managed, and provisioned modular cloud infrastructure using Terraform on AWS to ensure immutable and reproducible environments.",
      "Configured, provisioned, and secured AWS EC2 instances, VPS servers, and storage volumes with optimized firewall and security policies.",
      "Engineered automated backup and archive lifecycle routines for application assets and static media using Amazon S3.",
      "Configured and integrated Amazon Simple Email Service (SES) for transactional emails, domain verification, and delivery monitoring."
    ],
    technologies: ["AWS ECS", "AWS ECR", "AWS EC2", "AWS S3", "AWS SES", "Docker", "Terraform", "Linux", "Shell Scripting"],
    highlights: ["Containerized ECS Deployments", "Terraform Infrastructure as Code", "AWS S3 Backup Automation", "AWS SES Integration"]
  },
  {
    id: "nsdc",
    role: "AWS Cloud Intern",
    company: "National Skill Development Corporation (NSDC)",
    location: "Moodbidri, Karnataka, India",
    period: "Jul 2024 – Oct 2024",
    type: "Internship",
    bullets: [
      "Gained comprehensive hands-on experience provisioning and managing core AWS services including EC2, S3, and serverless Lambda functions.",
      "Practiced declarative infrastructure provisioning and state management using Terraform on AWS.",
      "Acquired key competencies in AWS CloudWatch monitoring, resource metrics tracking, and cloud cost management basics.",
      "Completed intensive guided technical labs on designing, securing, and deploying resilient cloud-based applications."
    ],
    technologies: ["AWS EC2", "AWS S3", "AWS Lambda", "Terraform", "CloudWatch", "Cloud Cost Optimization", "Linux"],
    highlights: ["Hands-on AWS Cloud Labs", "Terraform IaC Practice", "Cloud Cost Management & Monitoring"]
  },
  {
    id: "grow-for-tech",
    role: "Full Stack Web Development Intern",
    company: "Grow for Tech",
    location: "Bangalore, India",
    period: "Training & Project Internship",
    type: "Internship",
    bullets: [
      "Developed full-stack web application features, integrating frontend interfaces with backend services and databases.",
      "Implemented responsive web layouts and client-server REST communication protocols.",
      "Collaborated on code reviews, version control workflows with Git, and local container testing."
    ],
    technologies: ["Full Stack Web", "JavaScript", "HTML5/CSS3", "REST APIs", "Git", "Node.js Basics"],
    highlights: ["Full-Stack Architecture", "API Integration", "Responsive Web Design"]
  }
];

export const educationData: EducationItem[] = [
  {
    institution: "Yenepoya Institute of Technology",
    degree: "B.E. in Information Science and Engineering",
    period: "2022 – 2025",
    location: "Moodbidri, Karnataka, India",
    score: "CGPA: 7.0 / 10",
    coursework: [
      "Cloud Computing & Virtualization",
      "Operating Systems & Linux Architecture",
      "Data Structures & Algorithms",
      "Computer Networks & Protocols",
      "Database Management Systems",
      "Software Engineering & Agile Methodologies"
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "dockerized-ecs-deployment",
    title: "Dockerized Login Application Deployment on AWS ECS",
    subtitle: "Enterprise Containerized Web Deployment Pipeline",
    description: "Architected, containerized, and deployed a robust login and authentication web application on AWS Elastic Container Service (ECS). Configured Docker multi-stage builds, pushed images to Amazon ECR, and utilized Amazon S3 for static assets and secure cloud storage.",
    highlights: [
      "Built and optimized lightweight Docker containers with multi-stage builds to minimize image surface area.",
      "Configured Amazon ECR repository with image scanning and automated deployment triggers.",
      "Deployed container tasks on AWS ECS Fargate with load balancing and health check monitoring.",
      "Integrated AWS S3 buckets for high-durability static media and authentication asset storage."
    ],
    tags: ["AWS ECS", "Docker", "AWS ECR", "AWS S3", "Linux", "Application Load Balancer"],
    category: "Containerization",
    featured: true,
    metrics: [
      { label: "Deployment", value: "AWS ECS Fargate" },
      { label: "Registry", value: "Amazon ECR" },
      { label: "Storage", value: "Amazon S3" },
      { label: "Uptime", value: "99.9%" }
    ],
    architectureDiagram: [
      "User Request -> Route 53 / ALB -> AWS ECS (Docker Container) -> Database / Auth -> S3 Bucket (Assets)"
    ],
    githubUrl: "https://github.com/sharana-shetty/dockerized-login-ecs"
  },
  {
    id: "terraform-aws-infrastructure",
    title: "Automated AWS Cloud Infrastructure with Terraform (IaC)",
    subtitle: "Declarative Infrastructure as Code Automation",
    description: "Designed and implemented reusable Terraform modules to automate the provisioning of complete multi-tier AWS environments including Virtual Private Clouds (VPC), Subnets, EC2 Instances, Security Groups, and S3 Buckets.",
    highlights: [
      "Developed modular, dry, and reusable Terraform configurations for multi-environment deployments.",
      "Automated networking topology setup with public/private subnets, Internet Gateways, and Route Tables.",
      "Configured granular AWS IAM roles, least-privilege security group rules, and encrypted S3 state backends.",
      "Eliminated manual configuration drift through automated `terraform plan` & `terraform apply` workflows."
    ],
    tags: ["Terraform", "AWS VPC", "AWS EC2", "AWS S3", "IAM", "Infrastructure as Code"],
    category: "IaC",
    featured: true,
    metrics: [
      { label: "IaC Tool", value: "Terraform" },
      { label: "Provisioning Time", value: "< 3 mins" },
      { label: "Architecture", value: "Modular VPC" },
      { label: "Security", value: "Least Privilege" }
    ],
    architectureDiagram: [
      "Terraform Code -> Terraform Cloud / S3 Backend -> AWS Provider API -> VPC / EC2 / S3 / IAM Provisioning"
    ],
    githubUrl: "https://github.com/sharana-shetty/terraform-aws-iac"
  },
  {
    id: "iot-vertical-farming",
    title: "IoT-Based Automated Vertical Farming System",
    subtitle: "Smart Agriculture Monitoring & Environmental Automation",
    description: "Engineered an intelligent IoT automation system for vertical farming to monitor soil moisture, temperature, humidity, and lighting conditions in real-time, executing automated irrigation and climate control actions.",
    highlights: [
      "Integrated multi-sensor telemetry (soil moisture, temperature, light intensity) with microcontroller edge nodes.",
      "Designed automated pump triggers and environmental actuators based on dynamic sensor thresholds.",
      "Transmitted real-time telemetry data to cloud dashboard for remote monitoring and anomaly alerts.",
      "Delivered significant water conservation and optimized plant growth yield in vertical farming beds."
    ],
    tags: ["IoT", "Microcontrollers", "Automation", "Sensors", "Cloud Telemetry", "Embedded C/Java"],
    category: "Automation & IoT",
    featured: true,
    metrics: [
      { label: "Telemetry", value: "Real-time" },
      { label: "Water Savings", value: "~40%" },
      { label: "Automation", value: "24/7 Monitoring" },
      { label: "Domain", value: "AgriTech IoT" }
    ],
    architectureDiagram: [
      "IoT Sensors (Moisture/Temp) -> Edge Microcontroller -> Cloud Telemetry / Alert Engine -> Actuators / Water Pumps"
    ],
    githubUrl: "https://github.com/sharana-shetty/iot-vertical-farming"
  },
  {
    id: "aws-serverless-ses-pipeline",
    title: "Event-Driven Serverless Notification Pipeline (Lambda + SES)",
    subtitle: "Automated Transactional Alerting System",
    description: "Constructed an automated event-driven notification service using AWS Lambda, Amazon S3 event triggers, and Amazon SES for reliable, instantaneous email notifications upon cloud state changes.",
    highlights: [
      "Implemented serverless AWS Lambda microservice in Python/Node.js to parse incoming cloud events.",
      "Configured S3 ObjectCreated event triggers to automatically invoke serverless execution handlers.",
      "Integrated AWS SES with custom email templates, SPF/DKIM verification, and delivery bounce tracking."
    ],
    tags: ["AWS Lambda", "AWS SES", "AWS S3", "Serverless", "Event-Driven", "CloudWatch"],
    category: "Cloud Infrastructure",
    featured: false,
    metrics: [
      { label: "Compute", value: "AWS Lambda" },
      { label: "Latency", value: "< 500ms" },
      { label: "Delivery", value: "Amazon SES" },
      { label: "Architecture", value: "Event-Driven" }
    ],
    githubUrl: "https://github.com/sharana-shetty/aws-serverless-ses-pipeline"
  }
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Java Certification",
    issuer: "IIT Bombay Spoken Tutorial",
    year: "2022",
    description: "Comprehensive certification covering Core Java, Object-Oriented Programming, Data Structures, Exception Handling, and Multithreading.",
    badgeType: "Code"
  },
  {
    title: "AWS Cloud & DevOps Foundation",
    issuer: "National Skill Development Corporation (NSDC)",
    year: "2024",
    description: "Hands-on cloud certification in AWS Core Infrastructure (EC2, S3, Lambda, VPC), Terraform Infrastructure as Code, and Cloud Monitoring.",
    badgeType: "AWS"
  },
  {
    title: "Full Stack Web Development",
    issuer: "Grow for Tech, Bangalore",
    year: "2023",
    description: "Practical engineering internship & certification in modern web application development, REST APIs, and database integration.",
    badgeType: "DevOps"
  },
  {
    title: "IoT Systems & Automation Project Recognition",
    issuer: "Yenepoya Institute of Technology",
    year: "2024",
    description: "Recognized project for engineering smart IoT-driven vertical farming automation and sensor telemetry pipeline.",
    badgeType: "IoT"
  }
];
