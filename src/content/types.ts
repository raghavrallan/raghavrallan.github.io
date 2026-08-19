export type Health = "operational" | "degraded" | "shipping" | "archived";

export type Slo = {
  name: string;
  target: string;
  observed: string;
};

export type FlowNode = {
  label: string;
  detail: string;
};

export type CaseStudy = {
  problem: string[];
  ownership: string[];
  reliability: {
    failover: string;
    scaling: string;
    observability: string;
  };
  pipeline: { stage: string; detail: string }[];
  challenges: { title: string; detail: string }[];
  outcome: string[];
};

export type SystemCategory =
  | "Platform & SRE"
  | "Infrastructure"
  | "Data & AI"
  | "AI Products";

export type SystemLinks = {
  repo?: string;
  demo?: string;
};

export type SystemProject = {
  id: string;
  name: string;
  type: string;
  category: SystemCategory;
  org: string;
  period: string;
  health: Health;
  links?: SystemLinks;
  summary: string;
  capabilities: string[];
  stack: string[];
  flow: FlowNode[];
  slos: Slo[];
  caseStudy: CaseStudy;
};

export type Role = {
  id: string;
  service: string;
  org: string;
  location: string;
  period: string;
  status: "active" | "completed";
  scope: string;
  ownership: string[];
  stack: string[];
  signals: { label: string; value: string }[];
};

export type SkillGroup = {
  id: string;
  title: string;
  kind: string;
  description: string;
  skills: { name: string; usedIn: string[] }[];
};

export type ArchNode = {
  id: string;
  layer: string;
  component: string;
  tech: string;
  scaling: string;
  failure: string;
  monitoring: string;
  security: string;
};

export type Capability = {
  id: string;
  title: string;
  tagline: string;
  detail: string;
  practices: string[];
  signal: "ok" | "info" | "violet" | "warn";
};
