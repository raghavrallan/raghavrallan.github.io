import { deltas, profile, signals } from "@/content/profile";
import { RequestFlow } from "../system/RequestFlow";
import { Arrow, StatusDot } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";
import { RoleTicker } from "./RoleTicker";

const ctas = [
  { href: "#architecture", label: "View system architecture", primary: true },
  { href: "#capabilities", label: "Explore engineering work", primary: false },
  { href: "#systems", label: "View projects", primary: false },
];

export function Hero() {
  return (
    <section id="overview" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 md:pb-28 md:pt-40">
      <div aria-hidden className="rr-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl items-start gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 font-mono text-[11px] text-muted">
              <StatusDot />
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-fg sm:text-6xl lg:text-[4.25rem] lg:leading-[1.02]">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={110}>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-mono text-[13px] text-dim">
              <span className="text-ok">role:</span>
              <span className="text-fg">
                <RoleTicker />
              </span>
            </div>
            <p className="mt-1 font-mono text-[12.5px] text-dim">
              devops · sre · cloud &amp; platform · full stack systems
            </p>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-fg/90">
              {profile.headline}
            </p>
            <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-muted">
              {profile.subline}
            </p>
          </Reveal>

          <Reveal delay={210}>
            <div className="mt-9 flex flex-wrap gap-2.5">
              {ctas.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  className={
                    cta.primary
                      ? "group inline-flex items-center gap-2 rounded-lg bg-ok px-4 py-2.5 text-[13.5px] font-medium text-ink transition-transform hover:-translate-y-0.5"
                      : "group inline-flex items-center gap-2 rounded-lg border border-line-strong bg-panel px-4 py-2.5 text-[13.5px] text-muted transition-colors hover:border-dim hover:text-fg"
                  }
                >
                  {cta.label}
                  <Arrow className="transition-transform group-hover:translate-x-0.5" />
                </a>
              ))}
              <a
                href={profile.resumePath}
                download
                className="group inline-flex items-center gap-2 rounded-lg border border-line-strong bg-panel px-4 py-2.5 text-[13.5px] text-muted transition-colors hover:border-dim hover:text-fg"
              >
                Download resume
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13h10" />
                </svg>
              </a>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
              {signals.map((signal) => (
                <div key={signal.label} className="bg-panel px-4 py-4">
                  <dd className="font-mono text-2xl text-fg tabular-nums">
                    {signal.value}
                    <span className="text-base text-ok">{signal.unit}</span>
                  </dd>
                  <dt className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-dim">
                    {signal.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={140} className="lg:sticky lg:top-28">
          <RequestFlow />

          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {deltas.map((delta) => (
              <div
                key={delta.metric}
                className="rr-panel px-3 py-2.5"
                title={delta.how}
              >
                <p className="font-mono text-[13px] text-ok tabular-nums">
                  {delta.change}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-dim">
                  {delta.metric}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
