import { disciplines } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function About() {
  return (
    <section id="about" className="border-b border-line py-16 md:py-24">
      <Shell>
        <SectionHeading
          index="// Architectural perspective"
          title="From infrastructure to intelligent applications."
          body="Bridging the chasm between cloud orchestration, immutable pipelines, and production AI workloads."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <blockquote className="border border-line bg-surface p-6 lg:col-span-4">
            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-accent-deep">
              Engineering philosophy
            </p>
            <p className="mt-4 text-ink-soft">
              I work across the full engineering continuum — from bare-metal VPC topologies and Kubernetes node
              pools to CI/CD automation, platform observability, and AI infrastructure.
            </p>
            <p className="mt-4 text-ink-soft">
              Infrastructure should be immutable, self-healing, and invisible to the developers relying on it. At
              the same time, the sudden rise of foundation models requires engineers who comprehend both low-level
              container isolation and high-level RAG context delivery.
            </p>
            <p className="mt-6 font-display text-headline-sm text-ink">&ldquo;Reliability is not an accident.&rdquo;</p>
            <p className="mt-2 text-ink-soft">
              It is mathematically composed through deterministic IaC and proactive chaos verification.
            </p>
          </blockquote>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {disciplines.map((item) => (
              <article key={item.index} className="bento p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-headline-sm text-ink">{item.title}</h3>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">{item.index}</p>
                </div>
                <p className="mt-3 text-ink-soft">{item.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <span key={tool} className="chip chip-accent">
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Shell>
    </section>
  );
}
