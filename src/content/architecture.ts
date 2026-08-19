import type { ArchNode } from "./types";

/**
 * The reference architecture I design against. Each node carries the four
 * questions I ask of every layer: how does it scale, how does it fail, how do
 * I know, and how is it secured.
 */
export const archNodes: ArchNode[] = [
  {
    id: "users",
    layer: "L0",
    component: "Users & Traffic",
    tech: "Browsers · Mobile · Machine clients",
    scaling:
      "Traffic is the independent variable — everything below is sized against measured demand, not guessed peak. Load profiles are captured per surface so capacity planning is evidence-driven.",
    failure:
      "Clients are assumed unreliable: retries with exponential backoff and jitter, idempotency keys on writes, and graceful degradation rather than blank screens when a dependency is unavailable.",
    monitoring:
      "Real user monitoring for Core Web Vitals and error rates, split by region and device class. Synthetic checks run continuously from multiple regions so an outage is detected before a user reports it.",
    security:
      "Bot and abuse mitigation at the edge, strict transport security, and no trust extended to anything a client sends.",
  },
  {
    id: "cdn",
    layer: "L1",
    component: "CDN & WAF",
    tech: "Edge cache · TLS termination · WAF rules",
    scaling:
      "Static assets and cacheable responses are served from edge points of presence, so origin capacity is only spent on genuinely dynamic work. Cache hit ratio is a tracked efficiency metric.",
    failure:
      "Stale-while-revalidate keeps content flowing when origin is unhealthy. Origin failover targets a secondary region, and the edge serves a maintenance response rather than a timeout when everything behind it is down.",
    monitoring:
      "Cache hit ratio, edge error rates and origin fetch latency per point of presence — a regional problem is visible as a regional signal, not an aggregate blur.",
    security:
      "TLS termination with modern ciphers, WAF rules covering the OWASP top ten, and rate limiting applied before requests ever reach the origin.",
  },
  {
    id: "lb",
    layer: "L2",
    component: "Load Balancer & Ingress",
    tech: "Cloud LB · Kubernetes ingress controller",
    scaling:
      "Managed load balancers scale with connection volume; ingress controllers run as a horizontally scaled deployment with headroom held for failover, not just for peak.",
    failure:
      "Health checks eject unhealthy targets automatically. Multi-zone target groups mean a zone loss removes capacity but never removes the service. Connection draining lets in-flight requests finish during a rollout.",
    monitoring:
      "Request rate, error rate and latency distribution per target group, plus healthy-host counts as a leading indicator — hosts drop out before users notice.",
    security:
      "Public entry ends here. Everything downstream sits on private networking, with mutual TLS between ingress and services where the threat model calls for it.",
  },
  {
    id: "frontend",
    layer: "L3",
    component: "Frontend Layer",
    tech: "Next.js · React · TypeScript",
    scaling:
      "Static and incrementally regenerated pages are served from cache; only genuinely personalised rendering consumes compute. Server components keep payloads small so scaling is about bytes as much as instances.",
    failure:
      "Error boundaries contain component failures to a region of the page. When an API is unavailable the UI renders last-known state with an explicit staleness indicator instead of failing whole.",
    monitoring:
      "Core Web Vitals, hydration errors and client exception rates streamed to the observability stack, correlated with the deployment that introduced them.",
    security:
      "Strict content security policy, no secrets in client bundles, and all privileged calls proxied through the server so tokens never reach the browser.",
  },
  {
    id: "gateway",
    layer: "L4",
    component: "API Gateway",
    tech: "Routing · AuthN/Z · Rate limiting",
    scaling:
      "Stateless and horizontally scaled. Per-client rate limits protect downstream services from a single misbehaving consumer far more effectively than adding capacity does.",
    failure:
      "Circuit breakers open on sustained downstream failure so a slow dependency cannot exhaust the gateway's connection pool. Timeouts are set explicitly at every hop, never left to defaults.",
    monitoring:
      "Per-route RED metrics — rate, errors, duration — with trace propagation so a single request ID follows the call all the way to the database.",
    security:
      "Token validation and authorisation happen once, at the edge of the service mesh. Requests carry a verified identity from this point inward.",
  },
  {
    id: "services",
    layer: "L5",
    component: "Service Layer",
    tech: "Microservices on Kubernetes · FastAPI · Node.js",
    scaling:
      "Horizontal pod autoscaling on workload-appropriate signals — queue depth or concurrency rather than CPU where CPU is not the constraint. Node pools are segmented so batch work cannot evict request-serving pods.",
    failure:
      "Pod disruption budgets protect capacity during rollouts and node drains. Readiness and liveness probes are distinct and meaningful. Bulkheads isolate dependencies so one failing integration degrades one feature.",
    monitoring:
      "Every service publishes SLIs on its own contract, with burn-rate alerts on the SLO rather than pages on raw CPU. Distributed tracing spans every inter-service hop.",
    security:
      "Workload identity per service, no long-lived credentials, network policies denying by default, and admission control rejecting images that fail policy.",
  },
  {
    id: "data",
    layer: "L6",
    component: "Data Layer",
    tech: "PostgreSQL · Redis / Key Value · Object storage",
    scaling:
      "Read replicas absorb analytical and read-heavy traffic; connection pooling prevents replica exhaustion. Cache-aside keeps hot reads off the primary entirely.",
    failure:
      "Multi-AZ primaries with automated failover, point-in-time recovery, and restores rehearsed on a schedule — a backup that has never been restored is a hypothesis, not a backup. Cache is treated as optional, so eviction degrades latency and not correctness.",
    monitoring:
      "Replication lag, connection saturation, slow query logs and cache hit ratio. Storage growth is trended so capacity is expanded before it becomes an incident.",
    security:
      "Encryption at rest and in transit, credentials issued dynamically and rotated automatically, and no direct public network path to any datastore.",
  },
  {
    id: "observability",
    layer: "L7",
    component: "Observability Stack",
    tech: "Prometheus · Grafana · CloudWatch · Azure Monitor",
    scaling:
      "Metrics roll up over time so long-range queries stay cheap. Log retention is tiered — hot for recent, cold for compliance — because keeping everything hot is a budget decision disguised as a technical one.",
    failure:
      "The observability stack is deliberately independent of the systems it observes. If a cluster fails, its telemetry survives outside it, because monitoring that shares a failure domain with production is monitoring you cannot use during an incident.",
    monitoring:
      "It monitors itself: scrape failures, ingestion lag and rule evaluation duration are alerting SLIs. Silent monitoring is worse than none, because it manufactures false confidence.",
    security:
      "Telemetry is scrubbed of personal data at the collector, and dashboards and log search are scoped by team access rather than shared broadly.",
  },
  {
    id: "cloud",
    layer: "L8",
    component: "Cloud Infrastructure",
    tech: "AWS · Azure · GCP · Terraform · GitOps",
    scaling:
      "Everything is declared in code, so scaling is a reviewed pull request rather than a console action. Reusable modules mean a new compliant environment costs a merge, which is what cut provisioning time by 65%.",
    failure:
      "Multi-AZ by default and multi-region for tier-one systems. Disaster recovery has explicit RTO and RPO targets, and drift detection catches divergence between declared and actual state before it turns into an outage.",
    monitoring:
      "Cloud-native monitors cover the substrate — quotas, service health, cost anomalies — feeding the same observability stack as application telemetry so there is one place to look.",
    security:
      "Least-privilege IAM defined in code, policy gates in the pipeline before any apply, and no manual console changes in production environments.",
  },
];
