import type { SystemProject } from "./types";

const GH = "https://github.com/raghavrallan";

export const systems: SystemProject[] = [
  {
    id: "infralens",
    name: "InfraLens",
    type: "DevSecOps LLM Skills Suite",
    category: "Platform & SRE",
    org: "Product engineering · MoogleLabs",
    period: "2025 — present",
    health: "operational",
    links: { repo: `${GH}/infralens`, demo: "https://infralens.mooglelabs.com/" },
    summary:
      "An LLM-powered DevSecOps platform with two execution modules on one surface: a chat-driven library of reusable DevSecOps skills, and an autonomous intelligence layer where every recommended action is gated by action class and blast radius rather than by tool.",
    capabilities: [
      "Eight specialist skills — pipeline audit and generation, IaC review, policy-as-code, vuln triage, compliance mapping, incident analysis, executive reporting",
      "Risk Engine that resolves a gate for every action from its class × blast radius",
      "Six agent modules running read-only diagnose skills autonomously on a Redis/RQ queue",
      "Agent and Plan modes, with a planner that decomposes a request into separate skill agents",
      "Solution-architect agent graph: clarify → explore → design → critique → senior verify → finalize",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Azure OpenAI",
      "PostgreSQL",
      "Redis",
      "RQ",
      "APScheduler",
      "Docker",
      "Langfuse",
      "GitHub Actions",
    ],
    flow: [
      { label: "Chat UI (Next.js)", detail: "Static export served by the API process" },
      { label: "FastAPI /api/chat", detail: "Single entry point for every request" },
      { label: "Orchestrator", detail: "LLM tool-calling routes to a specialist skill" },
      { label: "Skill registry", detail: "One module per skill: prompt, schema, wiki" },
      { label: "Risk Engine", detail: "Action class × blast radius resolves the gate" },
      { label: "Findings & approvals", detail: "Diff-first, time-boxed, break-glass ready" },
      { label: "RQ workers", detail: "Queued workflows + isolated provider executors" },
    ],
    slos: [
      { name: "Pylint score", target: "≥ 9.0 / 10", observed: "enforced in CI" },
      { name: "Branch coverage", target: "≥ 90% with infra tests", observed: "enforced in CI" },
      { name: "Safety-direction actions", target: "never gated", observed: "by design" },
    ],
    caseStudy: {
      problem: [
        "The market answer to AI in DevOps is an agent marketplace with governance bolted on top — the catalog is the product and safety is an afterthought.",
        "Gating by tool is the wrong axis. Blocking 'Terraform' says nothing useful; what matters is whether an action is reversible and how much it can break.",
        "Autonomy without memory repeats mistakes: nothing captured whether a previously approved class of change went on to cause an incident.",
      ],
      ownership: [
        "Designed the safety model itself — a Risk Engine that resolves a gate for every action from action class × blast radius, escalating change gates one step when blast radius is high.",
        "Established the rule that safety-direction actions (rollback, isolate) are never gated: you gate entry into risk, never the escape from it.",
        "Built the skill framework — a `Skill` base class and registry where each skill ships its own system prompt, output schema and wiki page, so adding one is two files and no wiring.",
        "Built the orchestrator with Agent and Plan modes, forced-skill routing, and a multi-agent planner that decomposes a request into steps and synthesises the results.",
        "Built the intelligence layer: Redis/RQ queue, APScheduler cron enqueue, workflow/run/finding persistence, and normalisation of every skill output into gated findings.",
        "Built the solution-architect agent graph and routed its ADRs into the same findings and approvals inbox.",
        "Set up the quality gates — Pylint ≥ 9.0, unit and integration suites, ≥ 90% branch coverage — as a required check on branch protection.",
      ],
      reliability: {
        failover:
          "The Next.js frontend is a static export served by the same Uvicorn process as the API, so there is no separate Node runtime to fail in production. Provider executors run as isolated containers per cloud CLI, which means a broken `az` image cannot take down AWS or GitHub actions. The wiki and settings pages work before Azure OpenAI is configured at all.",
        scaling:
          "Skills are independent modules behind one registry, so the surface grows without touching the orchestrator. Workflow execution is queue-based on Redis/RQ and scales by adding workers; provider executors consume from the same queue but run separately from the intelligence worker so a slow cloud call cannot block diagnosis.",
        observability:
          "LLM calls go through a Langfuse drop-in client, so every skill invocation is traceable. Every workflow run persists its findings, and each finding carries its recommended action and resolved gate — the audit trail is the product surface, not a side channel.",
      },
      pipeline: [
        { stage: "pull request", detail: "Quality Gates check required by branch protection" },
        { stage: "lint", detail: "Pylint across app and executors, fails below 9.0" },
        { stage: "unit", detail: "pytest tests/unit, infra cases behind a flag" },
        { stage: "integration", detail: "Isolated Postgres/Redis, ≥ 90% branch coverage" },
        { stage: "merge", detail: "Squash to master once the single gate passes" },
        { stage: "deploy", detail: "Deploy workflow runs on master, does not re-run tests" },
      ],
      challenges: [
        {
          title: "Classify actions, not tools",
          detail:
            "The whole design turns on getting this axis right. A gate matrix over action class × environment, with blast radius as an escalation modifier, replaced the usual per-tool allowlist — and it is the thing that makes autonomy defensible to a change board.",
        },
        {
          title: "Cross-platform queue workers",
          detail:
            "RQ's default worker relies on SIGALRM, which does not exist on Windows. Wrote a worker class that runs in-process with a timer-based timeout so the same code runs on a developer's Windows machine and in a Linux container.",
        },
        {
          title: "Credentials that never reach the browser",
          detail:
            "Azure, AWS and GitHub connections plus Azure OpenAI config live in Postgres rather than environment files, and secrets are write-only from the UI's perspective. Only DATABASE_URL comes from the environment.",
        },
      ],
      outcome: [
        "Running publicly at infralens.mooglelabs.com, with the first milestone of the Intelligence Layer shipped.",
        "Every finding reaches the dashboard already carrying a recommended action and its resolved gate, so review is a decision rather than an investigation.",
        "Read-only diagnose skills run unattended across six agent modules; change execution stays deliberately out of scope until the actuation path is proven.",
        "Adding a skill is two files — the catalog and chatbot pick it up automatically.",
      ],
    },
  },
  {
    id: "sre-copilot",
    name: "SRE Copilot",
    type: "Multi-Tenant Observability & Incident Intelligence",
    category: "Platform & SRE",
    org: "Independent product",
    period: "2026 — present",
    health: "shipping",
    links: { repo: `${GH}/sre-copilot` },
    summary:
      "A full-stack observability platform built as 14 FastAPI microservices: it ingests metrics, logs, traces, errors and infrastructure state from lightweight agents, then layers AI incident hypothesis generation, alerting, SLO tracking, synthetic monitoring and CI/CD visibility on top — all multi-tenant.",
    capabilities: [
      "Metrics, logs, distributed traces and error tracking behind one ingest API",
      "AI hypothesis generation and root cause analysis on Azure OpenAI GPT-4o-mini",
      "Alert policies, SLO/SLI tracking and burn-rate alerting",
      "Synthetic HTTP monitors, vulnerability ingestion, and GitHub Actions / Azure DevOps pipeline visibility",
      "Full tenant and project isolation with RBAC across Owner, Admin, Engineer and Viewer",
    ],
    stack: [
      "FastAPI",
      "Python",
      "Django ORM",
      "PostgreSQL",
      "Redis",
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind",
      "Zustand",
      "Kubernetes",
      "Kustomize",
      "Docker",
      "Azure OpenAI",
      "Prometheus",
    ],
    flow: [
      { label: "Agents & SDK", detail: "Infra agent, Python SDK, Prometheus webhooks" },
      { label: "API gateway", detail: "JWT auth, rate limiting, CORS, routing" },
      { label: "14 microservices", detail: "Auth, incident, AI, metrics, logs, alerting, security…" },
      { label: "PostgreSQL + Redis", detail: "Shared Django ORM models, pub/sub" },
      { label: "WebSocket service", detail: "Redis pub/sub fan-out to live dashboards" },
      { label: "React SPA", detail: "nginx-served in Kubernetes, single entry point" },
    ],
    slos: [
      { name: "Tenant isolation", target: "enforced at every service", observed: "by design" },
      { name: "Live dashboard updates", target: "WebSocket with auto-reconnect", observed: "shipped" },
      { name: "Ingest auth", target: "API key per tenant", observed: "enforced" },
    ],
    caseStudy: {
      problem: [
        "Observability data is fragmented across tools by signal type — metrics in one product, logs in another, traces in a third — and correlation is left to the responder.",
        "During an incident the expensive step is forming a hypothesis, and that step is almost never assisted by the tooling that holds all the evidence.",
        "Running this for more than one team means real multi-tenancy and RBAC, which is exactly the part hobby observability stacks skip.",
      ],
      ownership: [
        "Designed and built the platform as 14 Python/FastAPI microservices with a single API gateway handling JWT verification, rate limiting and routing.",
        "Built the ingest path — metrics, traces, errors, logs, infrastructure, browser and vulnerability endpoints, authenticated per tenant with API keys.",
        "Built the AI service that generates incident hypotheses and root cause analysis on Azure OpenAI, coordinated by the incident service's state machine.",
        "Implemented multi-tenancy and RBAC across four roles, with tenant and project isolation enforced consistently through shared Django ORM models.",
        "Built the real-time layer: a WebSocket service fed by Redis pub/sub, driving live dashboards with auto-reconnect.",
        "Produced the Kubernetes deployment with Kustomize base and overlay, one parameterised Dockerfile building all 14 backends, and nginx as a single ingress avoiding CORS entirely.",
      ],
      reliability: {
        failover:
          "Every backend is stateless and independently deployable, so a failing connector service degrades one capability rather than the platform. PostgreSQL is external to the cluster and reached through a headless Service with explicit Endpoints, which keeps the database lifecycle separate from cluster churn. Redis runs as a StatefulSet with its own volume.",
        scaling:
          "Splitting by concern means the noisy paths scale independently — log ingestion, metrics collection and synthetic checks each have their own service and can be scaled without touching auth or incidents. The gateway absorbs rate limiting so a runaway agent throttles at the edge.",
        observability:
          "The platform exposes Prometheus metrics on `/metrics` from every service, and a dedicated audit service records API activity for compliance trails. It is instrumented the way it expects its own users to instrument their systems.",
      },
      pipeline: [
        { stage: "commit", detail: "GitHub Flow, feature branches off main" },
        { stage: "build", detail: "One parameterised Dockerfile builds all 14 services" },
        { stage: "compose", detail: "Docker Compose stack for local verification" },
        { stage: "kustomize", detail: "Base manifests plus a local secret overlay" },
        { stage: "deploy", detail: "kubectl apply -k, scripted rollout wait" },
        { stage: "verify", detail: "Health checks through the nginx entry point" },
      ],
      challenges: [
        {
          title: "Fourteen services, one build",
          detail:
            "Maintaining fourteen Dockerfiles would have guaranteed drift. A single parameterised `Dockerfile.service` taking service name and port as build args builds every backend, so a base-image change is one edit rather than fourteen.",
        },
        {
          title: "Async ORM in a sync framework",
          detail:
            "Django ORM gives shared models and centralised migrations across all services, but it is synchronous and FastAPI is not. Bridging with `sync_to_async` kept one model layer without blocking the event loop.",
        },
        {
          title: "CORS as an architecture smell",
          detail:
            "Rather than configure CORS across fifteen origins, nginx serves the SPA and proxies `/api` and `/ws` behind one NodePort. Same-origin by construction, and the browser never learns the topology.",
        },
      ],
      outcome: [
        "One platform answers metrics, logs, traces, errors, alerts, SLOs, synthetics, vulnerabilities and pipeline health for multiple tenants.",
        "Incident responders get AI-generated hypotheses attached to the incident rather than a blank investigation.",
        "The same codebase deploys to Docker Compose for development and Kubernetes via Kustomize for production-grade runs.",
      ],
    },
  },
  {
    id: "iac-amazon",
    name: "Multi-Cloud IaC Platform",
    type: "Infrastructure Automation System",
    category: "Infrastructure",
    org: "Turing — POD Lead, IaC Amazon",
    period: "Jul 2025 — May 2026",
    health: "operational",
    summary:
      "Production-grade Infrastructure as Code across AWS, Azure and GCP with reusable modular frameworks, end-to-end validation pipelines and governance standards adopted across engineering teams.",
    capabilities: [
      "Terraform, CDK, CDKTF (Python), Pulumi and CloudFormation orchestration",
      "Multi-cloud provisioning from one reusable module library",
      "Policy enforcement and compliance checks inside the pipeline",
      "Build → synth → test → policy → artifact validation workflows",
    ],
    stack: [
      "Terraform",
      "CDKTF",
      "Pulumi",
      "AWS CDK",
      "CloudFormation",
      "Python",
      "TypeScript",
      "Go",
      "HCL",
      "GitHub Actions",
      "Azure DevOps",
      "Jenkins",
      "S3",
    ],
    flow: [
      { label: "Module library", detail: "Versioned, reusable IaC building blocks" },
      { label: "Synth layer", detail: "CDKTF / Pulumi / CDK synthesise to a plan" },
      { label: "Validation pipeline", detail: "Build, test, policy checks, packaging" },
      { label: "Artifact store", detail: "S3-backed versioned artifacts" },
      { label: "Provisioning", detail: "AWS · Azure · GCP target environments" },
      { label: "Drift detection", detail: "Scheduled reconcile against declared state" },
    ],
    slos: [
      { name: "Pipeline success rate", target: "high and stable", observed: "meeting" },
      { name: "Policy gate coverage", target: "100% of environments", observed: "enforced" },
      { name: "Provisioning time", target: "reduced 65%", observed: "achieved" },
    ],
    caseStudy: {
      problem: [
        "Every team wrote its own infrastructure code, so the same VPC, IAM boundary and logging setup existed in a dozen slightly different, slightly wrong forms.",
        "Provisioning a compliant environment was a multi-day request rather than a self-service action.",
        "There was no consistent gate between 'this code exists' and 'this code is safe to apply to a cloud account'.",
      ],
      ownership: [
        "Designed and implemented production-grade IaC across AWS, Azure and GCP using Terraform, CDK, CDKTF (Python), Pulumi and CloudFormation.",
        "Built reusable, modular IaC frameworks in Python, TypeScript, Go, YAML, JSON and HCL to standardise provisioning across teams.",
        "Architected end-to-end validation pipelines covering build, synth, test, evaluation and artifact packaging with S3-backed storage.",
        "Established IaC design standards, governance practices and reusable patterns, then led the IaC/DevOps team delivering against them.",
        "Built a RAG + tool-using autonomous coding agent to automate repetitive engineering tasks, plus internal AI agents supporting the team's shift toward AI-assisted workflows.",
      ],
      reliability: {
        failover:
          "State is remote and locked, so a failed or interrupted apply never leaves the team without a recoverable source of truth. Artifacts are versioned in S3, which means any environment can be rebuilt from a known-good package rather than from whatever is currently on a laptop.",
        scaling:
          "Scaling here is organisational as much as technical: one reviewed module is consumed by many teams, so the cost of a new compliant environment approaches the cost of a pull request. Provisioning time dropped 65%.",
        observability:
          "The pipeline itself is the observability surface — synth output, test results and policy findings are attached to the pull request. Scheduled drift detection reports where reality has diverged from declared state before it becomes an incident.",
      },
      pipeline: [
        { stage: "build", detail: "Compile and resolve module dependencies" },
        { stage: "synth", detail: "Emit provider plan from CDKTF / Pulumi / CDK" },
        { stage: "test", detail: "Unit and contract tests over synthesised output" },
        { stage: "policy", detail: "Compliance and guardrail checks before apply" },
        { stage: "package", detail: "Versioned artifact written to S3" },
        { stage: "apply", detail: "Promoted per environment with approval gates" },
      ],
      challenges: [
        {
          title: "Five toolchains, one standard",
          detail:
            "Terraform, CDK, CDKTF, Pulumi and CloudFormation each model resources differently. The frameworks had to expose one consistent interface to engineers while still emitting idiomatic output per tool.",
        },
        {
          title: "Governance without friction",
          detail:
            "Policy gates that block delivery get bypassed. Checks were pushed as early as synth so engineers see failures in their own pull request, not at apply time in someone else's environment.",
        },
        {
          title: "Module versioning across teams",
          detail:
            "A shared module library means a breaking change is everyone's problem. Solved with semantic versioning, pinned consumption and a deprecation window rather than in-place edits.",
        },
      ],
      outcome: [
        "Compliant cloud environments became self-service for data and application teams.",
        "Provisioning time fell by 65% through reusable modules and automated validation.",
        "IaC design standards and governance practices were adopted as the team-wide default.",
        "An autonomous coding agent absorbed repetitive infrastructure tasks, freeing engineers for design work.",
      ],
    },
  },
  {
    id: "k8s-platform",
    name: "Kubernetes Platform (AKS / EKS / GKE)",
    type: "Cloud-Native Platform Engineering",
    category: "Platform & SRE",
    org: "Mooglabs — Associate Consultant",
    period: "Mar 2023 — present",
    health: "operational",
    summary:
      "Multi-cloud Kubernetes platform work across 15+ cloud modernization engagements: cluster architecture, autoscaling, networking, security and observability, plus the migration of VM-centric systems into cloud-native microservices.",
    capabilities: [
      "Cluster provisioning and lifecycle across AKS, EKS and GKE",
      "Autoscaling at pod and node level tuned per workload profile",
      "Networking, ingress and security posture as platform defaults",
      "Deployment pipelines via GitHub Actions, Jenkins and Azure DevOps",
    ],
    stack: [
      "Kubernetes",
      "AKS",
      "EKS",
      "GKE",
      "Docker",
      "Helm",
      "Kustomize",
      "Terraform",
      "GitOps",
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "Azure Monitor",
    ],
    flow: [
      { label: "Ingress + LB", detail: "Cloud load balancer into cluster ingress" },
      { label: "Workload tier", detail: "Namespaced services, HPA, pod disruption budgets" },
      { label: "Node pools", detail: "Workload-segmented pools with cluster autoscaler" },
      { label: "Platform services", detail: "Cert management, secrets, policy admission" },
      { label: "Observability", detail: "Prometheus, Grafana, CloudWatch, Azure Monitor" },
      { label: "Cloud substrate", detail: "AWS / Azure / GCP networking and identity" },
    ],
    slos: [
      { name: "Cluster availability", target: "99.99%", observed: "achieved" },
      { name: "Deployment runtime", target: "reduced 28%", observed: "achieved" },
      { name: "Engagements delivered", target: "15+ programmes", observed: "delivered" },
    ],
    caseStudy: {
      problem: [
        "Client estates were VM-first: long-lived servers, manual patching, deployment by runbook and no consistent recovery story.",
        "Each engagement rebuilt cluster networking, security and monitoring from scratch, so quality depended on who happened to be staffed.",
        "Release throughput was capped by pipeline runtime, and deployment risk sat with whoever ran the release.",
      ],
      ownership: [
        "Led 15+ cloud modernization and Kubernetes platform engagements across AWS, Azure and GCP.",
        "Architected AKS, EKS and GKE clusters with autoscaling, networking, security and observability, improving availability to 99.99%.",
        "Built reusable IaC modules and CI/CD pipelines via GitHub Actions, Jenkins and Azure DevOps, cutting provisioning time by 65%.",
        "Guided migration of VM-centric systems into cloud-native microservices on Kubernetes to improve resiliency and agility.",
        "Reduced deployment runtime by 28% by optimising pipeline steps and parallelising jobs.",
        "Evaluated organisational systems to surface workflow and communication gaps, then instituted process guardrails for consistent delivery.",
      ],
      reliability: {
        failover:
          "Control plane and workloads spread across availability zones, with pod disruption budgets and readiness gates so rolling updates cannot drain capacity below the level required to serve traffic. Node pools are segmented by workload class so one noisy tenant cannot evict another.",
        scaling:
          "Two-level autoscaling — horizontal pod autoscaling on workload signals, cluster autoscaler on pending pods — tuned per engagement rather than copied. Combined with HA architecture this delivered 99.99% availability.",
        observability:
          "Prometheus and Grafana for cluster and workload signals, with CloudWatch and Azure Monitor covering the cloud substrate underneath. Dashboards and alerts ship as part of the platform, so a new service is observable the day it is deployed rather than after its first incident.",
      },
      pipeline: [
        { stage: "build", detail: "Container image build with layer caching" },
        { stage: "scan", detail: "Image and dependency vulnerability scanning" },
        { stage: "package", detail: "Helm chart / Kustomize overlay per environment" },
        { stage: "deploy", detail: "GitOps sync, progressive rollout" },
        { stage: "verify", detail: "Health and readiness gates before promotion" },
        { stage: "rollback", detail: "Automatic revert on failed health verification" },
      ],
      challenges: [
        {
          title: "Migration without a maintenance window",
          detail:
            "Moving VM-centric systems to Kubernetes while they served production traffic meant running both estates in parallel and shifting traffic incrementally, with a rollback path at every step.",
        },
        {
          title: "Three clouds, one platform contract",
          detail:
            "AKS, EKS and GKE differ in networking, identity and node management. The platform exposes one contract to application teams while the differences stay contained inside reusable modules.",
        },
        {
          title: "Pipeline runtime as a delivery constraint",
          detail:
            "Long pipelines quietly reduce release frequency. Profiling the stages and parallelising independent jobs cut deployment runtime by 28% and raised developer throughput.",
        },
      ],
      outcome: [
        "Availability improved to 99.99% across architected clusters.",
        "Provisioning time cut by 65% through reusable IaC modules and pipelines.",
        "Deployment runtime reduced by 28%, giving teams faster feature delivery.",
        "VM-centric estates now run as cloud-native microservices with a real recovery story.",
      ],
    },
  },
  {
    id: "meetingmind",
    name: "MeetingMind",
    type: "AI Meeting Intelligence Platform",
    category: "AI Products",
    org: "Independent product",
    period: "2026",
    health: "shipping",
    links: { repo: `${GH}/meetingmind` },
    summary:
      "Captures meeting audio from microphone and system output, transcribes it live with speaker diarization, then turns the transcript into structured notes, trackable tasks and a semantically searchable history — six FastAPI services, three Celery workers and an Electron recorder.",
    capabilities: [
      "Real-time transcription via Deepgram Nova-3 with speaker diarization and multichannel audio",
      "Claude-generated executive summaries, decisions, action items and open questions",
      "Action items become trackable Kanban tasks with parsed due dates and assignees",
      "RAG search across all meeting history using OpenAI embeddings in pgvector",
      "Google and Microsoft calendar sync, plus Markdown / PDF / DOCX export",
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "FastAPI",
      "Python 3.12",
      "Celery",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "MinIO",
      "NGINX",
      "Electron",
      "Deepgram",
      "Claude",
      "OpenAI embeddings",
      "Docker",
    ],
    flow: [
      { label: "Electron recorder", detail: "AudioWorklet captures mic + system PCM" },
      { label: "meeting-svc", detail: "WebSocket relay to Deepgram, persists utterances" },
      { label: "NGINX gateway", detail: "Route-based proxy with WebSocket support" },
      { label: "ai-worker (Celery)", detail: "Claude generates notes, extracts tasks" },
      { label: "embedding-worker", detail: "OpenAI embeddings written to pgvector" },
      { label: "RAG query", detail: "Cosine similarity retrieval, Claude answers" },
      { label: "MinIO", detail: "S3-compatible audio storage for playback" },
    ],
    slos: [
      { name: "Transcription", target: "real time, streaming", observed: "shipped" },
      { name: "Stored API keys", target: "AES-256 encrypted at rest", observed: "enforced" },
      { name: "Calendar sync", target: "every 5 minutes", observed: "scheduled" },
    ],
    caseStudy: {
      problem: [
        "Meeting notes are written by whoever is least busy, which is rarely the person with the most context — and commitments made out loud never reach a tracker.",
        "Recordings pile up as an unsearchable archive: the answer exists but nobody can find which of forty meetings contains it.",
        "Real capture means system audio as well as microphone, which browsers cannot do — it needs a desktop process.",
      ],
      ownership: [
        "Designed the service split — auth, meeting, transcript, AI, project and task — behind an NGINX gateway with WebSocket support.",
        "Built the audio path: an Electron app capturing 16-bit PCM from mic and system output via AudioWorklet, streamed over WebSocket and relayed to Deepgram, with final utterances persisted as they arrive.",
        "Built the asynchronous processing pipeline on Celery with dedicated queues for AI, embeddings and calendar so one slow job class cannot starve another.",
        "Implemented the RAG layer: summaries, decisions, key points and utterance chunks embedded into pgvector, retrieved by cosine similarity and answered by Claude.",
        "Wired action-item extraction directly into the task service so commitments become Kanban rows with parsed due dates rather than a bullet in a document.",
      ],
      reliability: {
        failover:
          "Transcription persists utterances as they arrive rather than at the end, so a dropped connection loses seconds instead of a meeting. Post-processing is queued, which means a Claude or OpenAI outage delays notes without losing the transcript — the job retries against data already safely in Postgres.",
        scaling:
          "The three worker classes scale independently: note generation is expensive and bursty, embedding is throughput-bound, and calendar sync is a fixed five-minute cadence. Separating their queues means each scales on its own pressure. Audio lives in MinIO rather than a database, keeping large objects off the transactional path.",
        observability:
          "Flower provides live visibility into the Celery queues, which is where the interesting failures happen. Meeting state transitions through an explicit lifecycle, so a stuck meeting is visible as a status rather than inferred from missing notes.",
      },
      pipeline: [
        { stage: "record", detail: "Electron captures mic + system audio as PCM" },
        { stage: "transcribe", detail: "Deepgram streaming STT with diarization" },
        { stage: "finalize", detail: "Meeting moves to PROCESSING, job enqueued" },
        { stage: "summarise", detail: "Claude produces notes and action items" },
        { stage: "embed", detail: "OpenAI embeddings written to pgvector" },
        { stage: "search", detail: "RAG retrieval over the full history" },
      ],
      challenges: [
        {
          title: "System audio capture",
          detail:
            "Browsers cannot capture what the speakers are playing, which is the half of the conversation that matters most. An Electron main process with AudioWorklet-based PCM capture solved it, at the cost of shipping and maintaining a desktop app alongside the web dashboard.",
        },
        {
          title: "Streaming and durability at once",
          detail:
            "Live transcription needs low latency, but a transcript that only exists in memory is worthless if the meeting crashes. The meeting service broadcasts to viewers and persists final utterances on the same path.",
        },
        {
          title: "Retrieval that returns the right meeting",
          detail:
            "Embedding whole transcripts returns vague matches. Embedding summaries, decisions, key points and utterance chunks separately gives retrieval several granularities to match against.",
        },
      ],
      outcome: [
        "Meetings produce structured notes, tracked tasks and searchable history without anyone taking minutes.",
        "Commitments made in conversation land in a Kanban board with due dates instead of evaporating.",
        "The full stack — 15 services — comes up with a single `docker compose up`.",
      ],
    },
  },
  {
    id: "interviewace",
    name: "InterviewAce",
    type: "Desktop AI Interview Assistant",
    category: "AI Products",
    org: "Independent product",
    period: "2026",
    health: "shipping",
    links: { repo: `${GH}/InterviewAce` },
    summary:
      "An Electron desktop assistant for interview preparation: dual audio capture, real-time transcription in eleven languages, resume-aware answer generation, and a practice mode that scores answers on content and delivery.",
    capabilities: [
      "Simultaneous system audio and microphone capture, processed locally",
      "Eleven languages with speech recognition and matching AI response language",
      "Job description parsing with resume-to-JD skill matching and a scored gap analysis",
      "Company-specific preparation for six major tech companies, aligned to their stated values",
      "Practice mode with STAR guidance plus speech analysis — filler words, pace, clarity",
    ],
    stack: [
      "Electron",
      "React 18",
      "Vite",
      "Tailwind",
      "Zustand",
      "Framer Motion",
      "Node.js",
      "Express",
      "Azure OpenAI",
      "Web Speech API",
      "Docker",
      "NGINX",
    ],
    flow: [
      { label: "Electron main", detail: "Dual audio loopback, visibility modes, IPC" },
      { label: "React renderer", detail: "Transcript, chat, practice, resume, settings tabs" },
      { label: "Web Speech API", detail: "Live speech-to-text, language-aware" },
      { label: "Express API", detail: "Resume parsing, chat, transcript processing" },
      { label: "Azure OpenAI", detail: "Streaming answers grounded in the resume" },
      { label: "Practice engine", detail: "Question generation, scoring, speech metrics" },
    ],
    slos: [
      { name: "Audio processing", target: "100% local, no cloud", observed: "by design" },
      { name: "Answer grounding", target: "resume context on every answer", observed: "enforced" },
      { name: "Ethical use", target: "documented policy in-repo", observed: "published" },
    ],
    caseStudy: {
      problem: [
        "Interview preparation tools generate generic answers because they know nothing about the candidate's actual experience.",
        "Candidates rehearse content but never see their delivery — pace, filler words and clarity are invisible without measurement.",
        "Matching a résumé against a job description is done by eye, which is slow and misses the keywords that decide a screen.",
      ],
      ownership: [
        "Built the Electron shell with dual audio capture through `electron-audio-loopback`, keeping all audio processing local with a fallback path when loopback is unavailable.",
        "Built the Express backend — resume upload and parsing, chat with streaming responses, and transcript chunking and merging.",
        "Implemented resume-grounded answer generation on Azure OpenAI so responses reflect the candidate's real background rather than a generic template.",
        "Built job description parsing that extracts skills, responsibilities and keywords, then scores a resume against it and surfaces matched and missing skills visually.",
        "Built company-specific preparation with culture keywords, process detail and value-aligned question generation for six major tech companies.",
        "Built practice mode with question generation across behavioural, technical and situational types, scored feedback, and speech analysis covering filler words, words per minute and clarity.",
        "Wrote and published the ethical-use policy that ships with the product.",
      ],
      reliability: {
        failover:
          "Speech recognition runs through the Web Speech API in the renderer, so transcription continues if the backend is unreachable — only AI answers require the API. The dual-audio path falls back automatically to standard capture when loopback is unavailable, rather than failing to record at all.",
        scaling:
          "This is a desktop application, so scaling is per-user resource behaviour rather than replicas: transcription is continuous across tabs, audio is processed locally with no upload, and the only network cost is streaming completions.",
        observability:
          "Winston logging across the backend with a combined log for triage, and real-time audio level indicators in the UI so a user can see immediately whether capture is actually working — the most common failure in an audio app is silent.",
      },
      pipeline: [
        { stage: "install", detail: "Workspace install across backend, frontend, electron" },
        { stage: "dev", detail: "Concurrent backend, Vite frontend and Electron shell" },
        { stage: "build", detail: "Vite production build, Electron packaging" },
        { stage: "containerise", detail: "Docker Compose with nginx-served frontend" },
      ],
      challenges: [
        {
          title: "Capturing both sides of a conversation",
          detail:
            "An interview assistant that only hears the candidate is useless. Simultaneous system-audio and microphone capture with per-source level indicators was the hard requirement, and it is why this is a desktop app rather than a web page.",
        },
        {
          title: "Answers that sound like the candidate",
          detail:
            "Generic AI answers are obvious and unhelpful. Every response is grounded in the parsed resume, so the model draws on real projects rather than inventing plausible ones.",
        },
        {
          title: "Building it responsibly",
          detail:
            "A tool like this has an obvious misuse case. The repository ships an explicit ethical-use policy — practice and preparation, not deception — and that boundary shaped which features were built and which were not.",
        },
      ],
      outcome: [
        "Candidates practise against questions generated from their own resume and a specific company's stated values.",
        "Delivery is measured, not guessed: filler words, pace and clarity are scored alongside answer content.",
        "Resume-to-JD matching turns an eyeball comparison into a percentage with named missing skills.",
      ],
    },
  },
  {
    id: "fti-analytics",
    name: "Cost Analytics & Prediction Platform",
    type: "Full Stack System · Data & MLOps",
    category: "Data & AI",
    org: "Mooglelabs — FTI Construction",
    period: "2023 — 2025",
    health: "operational",
    summary:
      "End-to-end system on GCP for construction cost analytics and prediction: BigQuery data pipelines, Python feature engineering, containerised FastAPI inference services on Cloud Run, and CI/CD for model versioning.",
    capabilities: [
      "BigQuery pipelines for large-scale ingestion, transformation and analysis",
      "Python feature engineering feeding training and inference",
      "Containerised FastAPI ML services on Cloud Run with least-privilege IAM",
      "SHAP-based explainability wired into production observability",
    ],
    stack: [
      "GCP",
      "BigQuery",
      "Cloud Run",
      "FastAPI",
      "Python",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "SHAP",
    ],
    flow: [
      { label: "Client application", detail: "Analytics and prediction surface" },
      { label: "FastAPI service", detail: "Containerised inference API on Cloud Run" },
      { label: "Feature layer", detail: "Python feature engineering workflows" },
      { label: "BigQuery", detail: "Ingestion, transformation, analytical processing" },
      { label: "Model registry", detail: "Versioned models promoted via CI/CD" },
      { label: "Explainability", detail: "SHAP outputs joined to observability" },
    ],
    slos: [
      { name: "Inference availability", target: "99.9%", observed: "meeting" },
      { name: "Model promotion", target: "fully automated", observed: "achieved" },
      { name: "IAM posture", target: "least privilege", observed: "enforced" },
    ],
    caseStudy: {
      problem: [
        "Cost data arrived in volume but analysis was manual, so insight lagged the decisions it was meant to inform.",
        "Model work lived in notebooks with no repeatable path to production, which made every deployment a bespoke event.",
        "Predictions without explanation are hard to act on commercially — stakeholders needed to see why a number moved.",
      ],
      ownership: [
        "Designed and implemented the end-to-end GCP infrastructure for the platform.",
        "Architected BigQuery data pipelines for large-scale ingestion, transformation and analytical processing.",
        "Built Python-driven feature engineering workflows supporting model training and inference.",
        "Deployed containerised FastAPI ML services on Cloud Run with secure IAM roles and least-privilege access.",
        "Implemented CI/CD for model versioning and deployment using GitHub Actions.",
        "Integrated SHAP-based explainability with observability to monitor and interpret production ML workloads.",
      ],
      reliability: {
        failover:
          "Inference runs on Cloud Run, so instances are disposable and replaced automatically on failure. Model artifacts are versioned, which means rolling back a bad model is a deployment change rather than a retraining exercise.",
        scaling:
          "Request-driven autoscaling on the inference tier, with heavy transformation pushed into BigQuery where it scales independently of the serving path — analytical load never competes with prediction latency.",
        observability:
          "Beyond standard service metrics, SHAP explainability outputs are treated as production telemetry: shifts in feature attribution surface model drift long before accuracy complaints arrive from users.",
      },
      pipeline: [
        { stage: "ingest", detail: "Source data lands in BigQuery" },
        { stage: "transform", detail: "SQL transformations and feature engineering" },
        { stage: "train", detail: "Model training against versioned features" },
        { stage: "package", detail: "Container image with pinned model version" },
        { stage: "deploy", detail: "GitHub Actions to Cloud Run, scoped IAM" },
        { stage: "monitor", detail: "Service metrics plus SHAP attribution tracking" },
      ],
      challenges: [
        {
          title: "Notebook to production",
          detail:
            "Experimental model code assumes an interactive session. Restructuring it into deterministic, versioned pipeline stages was the difference between a demo and a deployable service.",
        },
        {
          title: "Least privilege that still works",
          detail:
            "Scoping IAM tightly on GCP means enumerating exactly what each service touches. Done properly once in Terraform, it stops being a per-deployment negotiation.",
        },
        {
          title: "Detecting drift early",
          detail:
            "Accuracy degradation is visible late and expensive. Tracking SHAP attribution shifts made drift observable as a monitoring signal rather than a business complaint.",
        },
      ],
      outcome: [
        "Analytics and prediction run as a repeatable production system rather than manual analysis.",
        "Model releases are versioned and automated, so promotion and rollback are ordinary operations.",
        "Explainability is available alongside every prediction, which is what made the output commercially usable.",
      ],
    },
  },
];

export const systemCategories = [
  "All",
  ...Array.from(new Set(systems.map((s) => s.category))),
] as const;
