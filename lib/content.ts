import type { Discipline, Project, Role, SkillGroup, Stat, TopologyNode } from "@/lib/types";

export const profile = {
  name: "Raghav Rallan",
  role: "Creative Engineering",
  email: "raghavrallan80@gmail.com",
  github: "https://github.com/raghavrallan",
  githubLabel: "github.com/raghavrallan",
  linkedin: "https://www.linkedin.com/in/raghav-rallan-9b5bb524a",
  linkedinLabel: "linkedin.com/in/raghav-rallan-9b5bb524a",
  resumeHref: "mailto:raghavrallan80@gmail.com?subject=Resume%20Request%20-%20Raghav%20Rallan",
  location: "Mohali, IN",
  availability: "Open to opportunities",
} as const;

export const navigation = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#playground", label: "Playground" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const stats: Stat[] = [
  { value: "4 Yrs", label: "Production Exp" },
  { value: "15+", label: "Cloud / K8s Deliv." },
  { value: "AWS · AZ · GCP", label: "Multi-Cloud Core" },
  { value: "Mohali, IN", label: "Base Location" },
];

export const topology: TopologyNode[] = [
  {
    index: "01",
    title: "Multi-Cloud Substrate",
    detail: "AWS Transit Gateway · Azure VNet · GCP VPC",
    tools: ["AWS", "Azure", "GCP"],
  },
  {
    index: "02",
    title: "Infrastructure as Code",
    detail: "Modular State Stores · S3 Backends · Least Privilege",
    tools: ["Terraform", "AWS CDK", "Pulumi"],
  },
  {
    index: "03",
    title: "Container Orchestration",
    detail: "EKS / AKS / GKE · HPA & Karpenter · Istio Mesh",
    tools: ["Kubernetes", "Helm", "Docker"],
  },
  {
    index: "04",
    title: "CI/CD & GitOps Delivery",
    detail: "Trivy Scans · Canary Deployment · -28% Runtime",
    tools: ["GitHub Actions", "Jenkins", "ArgoCD"],
  },
  {
    index: "05",
    title: "Intelligent Runtime & APIs",
    detail: "RLHF Pipelines · FastAPI · Vector Retrievable RAG",
    tools: ["FastAPI", "Node.js", "React"],
  },
];

export const disciplines: Discipline[] = [
  {
    index: "01 // PLATFORM",
    title: "Cloud & Platform Eng",
    body: "Multi-cloud architectures across AWS, Azure, and GCP. Enterprise EKS/AKS cluster configuration, zero-downtime rolling upgrades, and VPC routing.",
    tools: ["Kubernetes", "Transit VPC", "Helm"],
  },
  {
    index: "02 // DEVOPS",
    title: "DevOps & Automation",
    body: "Reusable Terraform modules, declarative GitOps workflows, dynamic runner autoscaling, and automated canary rollouts with automated rollbacks.",
    tools: ["Terraform", "GitHub Actions", "GitOps"],
  },
  {
    index: "03 // AI INFRA",
    title: "AI & Data Engineering",
    body: "LLM evaluation rubrics, RLHF training datasets, RAG document indexing, BigQuery serverless pipelines, and SHAP explainability systems.",
    tools: ["RLHF", "AWS CDK", "RAG / Agents"],
  },
  {
    index: "04 // FULL-STACK",
    title: "Full-Stack Engineering",
    body: "High-throughput asynchronous APIs in FastAPI and Node.js. Reactive interfaces in React paired with real-time bidirectional WebSocket events.",
    tools: ["FastAPI", "Node.js", "WebSockets"],
  },
];

export const roles: Role[] = [
  {
    title: "Consultant",
    company: "Seasia Infotech · Mohali, India",
    period: "November 2026 – Present",
    points: [],
    tools: [],
  },
  {
    title: "Associate Consultant – DevOps & Cloud Engineering",
    company: "MoogleLabs · Mohali, India",
    period: "March 2023 – November 2026",
    points: [
      "Delivered and supported 15+ cloud modernization and Kubernetes platform engagements across AWS, Azure, and GCP.",
      "Designed and operated AKS, EKS, and GKE clusters with automated horizontal/vertical pod scaling, network policies, and Datadog/CloudWatch telemetry.",
      "Built battle-tested Infrastructure-as-Code modules in Terraform; developed automated zero-downtime CI/CD pipelines.",
      "Migrated legacy VM-centric workloads toward containerized, auto-healing Kubernetes microservice pods.",
      "Reduced pipeline execution runtime by 28% through job parallelization, Docker build caching, and custom runner provisioning.",
    ],
    tools: [
      "AWS",
      "Azure",
      "GCP",
      "Kubernetes (EKS/AKS/GKE)",
      "Terraform",
      "GitHub Actions",
      "Docker",
      "Jenkins",
    ],
  },
  {
    title: "LLM Infrastructure Trainer — Amazon IaC RLHF Project",
    company: "Turing · Remote",
    period: "July 2025 – January 2026",
    points: [
      "Evaluated and improved frontier LLM code generation on complex AWS Infrastructure-as-Code engineering tasks.",
      "Prepared and vetted high-fidelity training datasets, multi-turn fine-tuning examples, and benchmark synthesis suites.",
      "Authored reusable TypeScript AWS CDK constructs and reference cloud architecture patterns for reinforcement learning.",
      "Assessed generated infrastructure code across least-privilege IAM security, state durability, cost, and syntax validity.",
    ],
    tools: ["AWS CDK", "TypeScript", "RLHF", "LLM Evaluation", "RAG", "Terraform"],
  },
  {
    title: "Trainee – DevOps & Cloud Engineering",
    company: "Seasia Infotech · Mohali, India",
    period: "September 2022 – March 2023",
    points: [
      "Hands-on automated provisioning using Terraform, Docker containers, Kubernetes manifests, and Python automation.",
      "Supported CI/CD pipeline hardening with automated linting, security scans, and artifact versioning.",
      "Assisted continuous deployment and rollback testing for multi-container microservice deployments on Linux nodes.",
    ],
    tools: ["Docker", "Kubernetes", "Python", "Terraform", "Bash", "Linux"],
  },
];

export const projects: Project[] = [
  {
    index: "PROJ // 01",
    category: "ENTERPRISE IOT",
    title: "DLS — Device Lifecycle System",
    role: "Role: DevOps Engineer & Full-Stack Architect",
    summary:
      "Enterprise device operations platform with real-time lifecycle tracking, RSVD workflows, asynchronous notifications, and multi-tier security hardening.",
    flowLabel: "SYSTEM FLOW",
    flowTitle: "AWS EKS CLUSTER",
    steps: ["React SPA", "Gateway", "Kafka", "EKS Pods"],
    notes: [
      "RSVD engine + dynamic notification preferences",
      "Remediated 12 critical npm CVEs via container scanning",
      "Kafka partition tuning for high ingest throughput",
    ],
    tools: ["Kubernetes", "Kafka", "WebSockets", "AWS WAF"],
  },
  {
    index: "PROJ // 02",
    category: "AI INFRASTRUCTURE",
    title: "Amazon IaC RLHF Framework",
    role: "Role: Cloud & AI Infra Specialist (Turing)",
    summary:
      "Autonomous IaC evaluation pipeline feeding multi-turn reinforcement learning benchmarks for generative AWS architecture constructs.",
    flowLabel: "SYNTHESIS PIPELINE",
    flowTitle: "CDK / RAG ENGINE",
    steps: ["IaC Prompt", "RAG Docs", "CDK Synth", "S3 Artifact"],
    notes: [
      "TypeScript & Python AWS CDK construct libraries",
      "Multi-tier evaluation rubrics for least-privilege IAM",
      "Automated syntax verification and S3 state caching",
    ],
    tools: ["AWS CDK", "Terraform", "TypeScript", "RLHF"],
  },
  {
    index: "PROJ // 03",
    category: "MLOPS & BIG DATA",
    title: "FTI Construction Analytics",
    role: "Role: Cloud Platform & MLOps (MoogleLabs)",
    summary:
      "Cloud-native ML platform predicting construction material cost fluctuations and variance using BigQuery ingestion and SHAP explainability.",
    flowLabel: "PIPELINE TOPOLOGY",
    flowTitle: "GCP CLOUD RUN",
    steps: ["Data Ingest", "BigQuery", "Cloud Run", "SHAP UI"],
    notes: [
      "Serverless inference via FastAPI on GCP Cloud Run",
      "BigQuery scheduled pipelines for feature extraction",
      "Zero-trust IAM service accounts with secret manager",
    ],
    tools: ["GCP", "BigQuery", "Cloud Run", "FastAPI"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Cloud Platforms",
    items: ["AWS", "Microsoft Azure", "Google Cloud (GCP)", "Multi-Cloud Routing", "Cost Governance"],
  },
  {
    title: "Containers & Orchestration",
    items: ["Kubernetes", "Amazon EKS", "Azure AKS", "Google GKE", "Docker", "Helm Charts", "Kustomize"],
  },
  {
    title: "Infrastructure as Code",
    items: ["Terraform", "AWS CDK", "CDKTF", "CloudFormation", "Pulumi", "HCL"],
  },
  {
    title: "CI/CD & Delivery",
    items: ["GitHub Actions", "Jenkins", "Azure DevOps", "GitOps", "Canary Releases"],
  },
  {
    title: "Observability & Security",
    items: ["Prometheus", "Grafana", "CloudWatch", "AWS WAF", "Trivy Vulnerability Scan", "IAM Least-Privilege"],
  },
  {
    title: "AI & Programming",
    items: ["Python", "TypeScript", "FastAPI", "RLHF Workflows", "RAG Pipeline", "GCP BigQuery", "Node.js / React"],
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "Punjabi University, Patiala, Punjab",
  graduation: "Graduation: May 2025",
  validationTitle: "15+ Production Deliveries",
  validationBody: "Multi-Cloud K8s, EKS, IaC & RLHF Systems",
  validationStatus: "Active Production Status",
} as const;
