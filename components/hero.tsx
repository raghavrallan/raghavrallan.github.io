import { profile, stats, topology } from "@/lib/content";
import { Shell } from "@/components/shell";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-line">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Shell className="relative grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-muted">
              DevOps / Cloud / AI Engineering
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">
              <span className="pulse size-1.5 rounded-full bg-accent" />
              {profile.availability}
            </span>
          </div>
          <h1 className="mt-6 font-display text-display-mobile text-balance text-ink md:text-display">
            I Engineer the Systems
            <span className="block">
              That Power <span className="text-accent">What&apos;s Next.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.125rem] leading-7 text-ink-soft">
            I&apos;m Raghav Rallan — a DevOps, Cloud Modernization &amp; LLM Infrastructure Engineer with 4
            years of experience building resilient multi-cloud foundations, automated delivery pipelines, and
            scalable AI infrastructure.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let&apos;s Connect
            </a>
            <a href={profile.resumeHref} className="btn btn-accent">
              Resume
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-2 border border-line bg-surface md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col border-line p-4 not-last:border-b md:not-last:border-b-0 md:not-last:border-r">
                <dt className="order-2 mt-1 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-muted">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display text-headline-sm text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="bento p-5 lg:col-span-6 lg:p-6" aria-label="System topology">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-muted">
                System_topology_v4.2
              </p>
              <p className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">
                Uptime 99.98% · Latency 14ms
              </p>
            </div>
            <span className="chip chip-accent">Cluster active // 14 nodes</span>
          </div>
          <ol className="mt-5 divide-y divide-line border-y border-line">
            {topology.map((node) => (
              <li key={node.index} className="grid gap-3 py-4 sm:grid-cols-[auto_1fr]">
                <span className="font-mono text-[0.6875rem] text-accent">{node.index}</span>
                <div>
                  <p className="font-display text-headline-sm text-ink">{node.title}</p>
                  <p className="mt-1 text-[0.8125rem] text-ink-soft">{node.detail}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {node.tools.map((tool) => (
                      <span key={tool} className="chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
            Autoscaling enabled
          </p>
        </aside>
      </Shell>
    </section>
  );
}
