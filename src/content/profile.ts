export const profile = {
  name: "Raghav Rallan",
  handle: "raghav-rallan",
  role: "DevOps Engineer · SRE · Cloud & Full Stack Systems Engineer",
  roleParts: [
    "DevOps Engineer",
    "Site Reliability Engineer",
    "Cloud & Platform Engineer",
    "Full Stack Systems Engineer",
  ],
  headline:
    "I build and operate reliable, scalable, and observable cloud systems powering modern applications and AI platforms.",
  subline:
    "Four years across AWS, Azure and GCP — designing Kubernetes platforms, Terraform-driven infrastructure, GitOps delivery pipelines and the observability that keeps them honest. From request ingress to cloud substrate, I own the whole path.",
  location: "Mohali, Punjab, India",
  timezone: "IST · UTC+05:30",
  email: "raghavrallan80@gmail.com",
  phone: "+91 8198042151",
  // TODO: replace with your canonical profile URLs
  github: "https://github.com/raghavrallan",
  linkedin: "https://www.linkedin.com/in/raghavrallan/",
  resumePath: "/raghav-rallan-resume.pdf",
  availability: "Open to Senior DevOps / SRE / Platform Engineering roles",
  education: {
    degree: "BCA",
    institution: "Punjab University, Patiala",
    year: "May 2025",
  },
  languages: ["English", "Hindi", "Punjabi"],
} as const;

/**
 * Every number here is traceable to delivered work — nothing is invented.
 */
export const signals = [
  {
    label: "Years in production",
    value: "4",
    unit: "yrs",
    note: "DevOps, cloud modernization and LLM infrastructure",
  },
  {
    label: "Platform engagements",
    value: "15",
    unit: "+",
    note: "Cloud modernization & Kubernetes programmes led",
  },
  {
    label: "Availability achieved",
    value: "99.99",
    unit: "%",
    note: "AKS / EKS / GKE clusters with HA + autoscaling",
  },
  {
    label: "Clouds operated",
    value: "3",
    unit: "",
    note: "AWS · Azure · GCP, multi-cloud IaC",
  },
] as const;

export const deltas = [
  { metric: "Provisioning time", change: "-65%", how: "Reusable IaC modules" },
  { metric: "Deployment runtime", change: "-28%", how: "Parallelised CI jobs" },
  { metric: "Build + test time", change: "-40%", how: "Optimised CI stages" },
  {
    metric: "Deploy success rate",
    change: "75% → 92%",
    how: "E2E test suite + linting gates",
  },
] as const;

export const navigation = [
  { href: "#overview", label: "Overview", index: "01" },
  { href: "#capabilities", label: "Capabilities", index: "02" },
  { href: "#systems", label: "Systems", index: "03" },
  { href: "#architecture", label: "Architecture", index: "04" },
  { href: "#timeline", label: "Timeline", index: "05" },
  { href: "#stack", label: "Stack", index: "06" },
  { href: "#principles", label: "Principles", index: "07" },
  { href: "#contact", label: "Contact", index: "08" },
] as const;
