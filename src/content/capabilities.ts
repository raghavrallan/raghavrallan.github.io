import type { Capability } from "./types";

export const capabilities: Capability[] = [
  {
    id: "reliability",
    title: "System Reliability Engineering",
    tagline: "Uptime, scalability and fault tolerance as design inputs",
    detail:
      "Reliability is decided during design, not recovered during an incident. I define SLIs that reflect what users actually experience, set SLOs the business agrees to, and use error budgets to arbitrate between shipping and stabilising.",
    practices: [
      "SLI/SLO definition tied to user-visible behaviour",
      "Error budget policy that governs release decisions",
      "Failure mode analysis before launch, not after",
      "HA architecture achieving 99.99% availability across AKS/EKS/GKE",
    ],
    signal: "ok",
  },
  {
    id: "delivery",
    title: "CI/CD & Release Engineering",
    tagline: "Safe, fast, boring deployments",
    detail:
      "A deployment should be the least interesting event of the day. I build pipelines where verification happens early, promotion is gated on evidence, and rollback is a first-class path rather than an improvised one.",
    practices: [
      "Pipelines on GitHub Actions, Jenkins, Azure DevOps, CodePipeline and Cloud Build",
      "GitOps promotion with environment-scoped approval gates",
      "Progressive rollout with automated health verification",
      "Parallelised jobs — 28% faster deploys, 40% faster builds",
    ],
    signal: "info",
  },
  {
    id: "architecture",
    title: "Cloud Architecture Design",
    tagline: "Distributed systems across AWS, Azure and GCP",
    detail:
      "I design for the failure modes of the substrate: zone loss, quota exhaustion, noisy neighbours and network partitions. Every architecture is expressed as code so the diagram and the reality cannot drift apart unnoticed.",
    practices: [
      "Multi-cloud IaC in Terraform, CDKTF, Pulumi, CDK and CloudFormation",
      "Network, identity and security boundaries designed up front",
      "Disaster recovery with explicit RTO and RPO targets",
      "Reusable modules — 65% reduction in provisioning time",
    ],
    signal: "violet",
  },
  {
    id: "observability",
    title: "Observability Engineering",
    tagline: "Know, don't assume",
    detail:
      "Monitoring tells you something broke; observability tells you why. I instrument metrics, logs and traces so a question nobody anticipated can still be answered at three in the morning without shipping new code.",
    practices: [
      "Prometheus, Grafana, CloudWatch, Azure Monitor and Log Analytics",
      "Distributed tracing with propagation across every service hop",
      "Burn-rate alerting on SLOs instead of raw resource thresholds",
      "Dashboards shipped with the service, not bolted on after an incident",
    ],
    signal: "warn",
  },
  {
    id: "fullstack",
    title: "Full Stack System Ownership",
    tagline: "Frontend, backend and infrastructure as one system",
    detail:
      "Splitting ownership at the deployment boundary is how latency problems become nobody's problem. I work across React and Next.js, FastAPI and Node.js services, and the Kubernetes and cloud infrastructure underneath them.",
    practices: [
      "Next.js and React frontends with server-first rendering",
      "FastAPI, Django and Node.js service layers",
      "Data layer design across PostgreSQL, BigQuery and caching tiers",
      "One engineer accountable from request ingress to cloud substrate",
    ],
    signal: "ok",
  },
  {
    id: "ai",
    title: "AI Infrastructure & Automation",
    tagline: "LLM systems applied to engineering work",
    detail:
      "I build the infrastructure that makes AI workloads operable — secure, observable, cost-aware — and I use agentic workflows to absorb the repetitive parts of infrastructure engineering.",
    practices: [
      "RAG pipelines grounded in runbooks, postmortems and architecture docs",
      "Tool-using autonomous agents with explicitly scoped blast radius",
      "MLOps: versioned models, automated promotion, SHAP-based drift monitoring",
      "AI-assisted engineering workflows adopted at team level",
    ],
    signal: "info",
  },
];

export const principles = [
  {
    n: "01",
    title: "Reliability over features",
    detail:
      "A feature nobody can reach is worth nothing. When the error budget is spent, stability wins the argument.",
  },
  {
    n: "02",
    title: "Automation over manual work",
    detail:
      "Anything done twice by hand gets written down as code. Manual steps are how knowledge stays trapped in one person's head.",
  },
  {
    n: "03",
    title: "Observability over assumptions",
    detail:
      "'It should be fine' is not a status. If a claim about the system cannot be verified from telemetry, it is a guess.",
  },
  {
    n: "04",
    title: "Scalability by design",
    detail:
      "Capacity is planned against measured demand. Retrofitting scale into a system that assumed a single instance costs more than building for it initially.",
  },
  {
    n: "05",
    title: "Failure is expected, not exceptional",
    detail:
      "Nodes die, zones drop, dependencies time out. Systems are designed around those events rather than surprised by them.",
  },
  {
    n: "06",
    title: "Systems should self-heal",
    detail:
      "Health checks, autoscaling and automated rollback handle the known cases. Humans should be paged for judgement, not for restarts.",
  },
] as const;

export const valueProps = [
  {
    claim: "I think in systems, not features",
    evidence:
      "Every change is evaluated against its blast radius, its failure modes and what it costs to operate — not just whether it works on merge day.",
  },
  {
    claim: "I design for failure scenarios",
    evidence:
      "Zone loss, dependency timeouts and bad deploys are planned for up front. That thinking is what produced 99.99% availability across architected clusters.",
  },
  {
    claim: "I automate everything repeatable",
    evidence:
      "Reusable IaC modules and validation pipelines cut provisioning time by 65%, and pipeline optimisation cut deployment runtime by 28%.",
  },
  {
    claim: "I understand full stack and infrastructure",
    evidence:
      "Next.js and React through FastAPI and Node.js services down to Kubernetes, Terraform and multi-cloud networking — one person who can follow a latency problem the whole way down.",
  },
  {
    claim: "I build production-grade systems",
    evidence:
      "15+ cloud modernization and Kubernetes engagements delivered across AWS, Azure and GCP, plus IaC standards and governance adopted team-wide.",
  },
] as const;
