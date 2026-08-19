import { Reveal } from "../ui/Reveal";

const domains = [
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    note: "SRE core",
    items: ["AWS", "Azure", "GCP", "Kubernetes"],
  },
  {
    id: "reliability",
    title: "Reliability Engineering",
    note: "keep it up",
    items: ["SLIs", "SLOs", "Incident response", "Monitoring"],
  },
  {
    id: "automation",
    title: "DevOps Automation",
    note: "ship safely",
    items: ["CI/CD", "GitOps", "Infrastructure as Code"],
  },
  {
    id: "fullstack",
    title: "Full Stack Systems",
    note: "end to end",
    items: ["Frontend", "Backend", "APIs", "Integration"],
  },
  {
    id: "ai",
    title: "AI Infrastructure",
    note: "applied",
    items: ["LLM systems", "RAG pipelines", "Automation agents"],
  },
];

export function Domains() {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
      {domains.map((domain, i) => (
        <Reveal key={domain.id} delay={i * 40} className="bg-panel">
          <div className="h-full p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ok">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] text-dim">
                {domain.note}
              </span>
            </div>
            <h3 className="mt-3 text-[14px] font-medium leading-snug text-fg">
              {domain.title}
            </h3>
            <ul className="mt-3 space-y-1">
              {domain.items.map((item) => (
                <li key={item} className="font-mono text-[11.5px] text-dim">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
