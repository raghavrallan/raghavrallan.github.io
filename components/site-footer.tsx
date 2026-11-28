import { profile } from "@/lib/content";
import { Shell } from "@/components/shell";

export function SiteFooter() {
  return (
    <footer className="bg-canvas py-10">
      <Shell className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-semibold text-ink">{profile.name}</p>
          <p className="mt-2 text-ink-soft">Designed with curiosity. Engineered with purpose.</p>
          <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
            System core // Latency 14ms // Cloud architect
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-soft hover:text-accent">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-soft hover:text-accent">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-soft hover:text-accent">
            Email
          </a>
          <a href="#hero" className="btn btn-secondary">
            Back to Top
          </a>
        </div>
      </Shell>
      <Shell>
        <p className="mt-8 border-t border-line pt-4 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
          © 2026 Raghav Rallan. All rights reserved.
        </p>
      </Shell>
    </footer>
  );
}
