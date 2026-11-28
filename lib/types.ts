export interface Stat {
  value: string;
  label: string;
}

export interface TopologyNode {
  index: string;
  title: string;
  detail: string;
  tools: string[];
}

export interface Discipline {
  index: string;
  title: string;
  body: string;
  tools: string[];
}

export interface Role {
  title: string;
  company: string;
  period: string;
  points: string[];
  tools: string[];
}

export interface Project {
  index: string;
  category: string;
  title: string;
  role: string;
  summary: string;
  flowLabel: string;
  flowTitle: string;
  steps: string[];
  notes: string[];
  tools: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface InquiryInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface InquiryState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<keyof InquiryInput, string>>;
}
