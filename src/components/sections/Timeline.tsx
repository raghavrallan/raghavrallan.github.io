import { roles } from "@/content/experience";
import { cn } from "@/lib/utils";
import { Chip, StatusDot } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";

export function Timeline() {
  return (
    <ol className="relative space-y-5 sm:pl-8">
      {/* Ownership rail */}
      <span
        aria-hidden
        className="absolute left-[11px] top-4 bottom-4 hidden w-px bg-gradient-to-b from-ok/50 via-line-strong to-transparent sm:block"
      />

      {roles.map((role, i) => (
        <Reveal key={role.id} delay={i * 60} as="li" className="relative">
          <span
            aria-hidden
            className={cn(
              "absolute -left-8 top-6 hidden h-[9px] w-[9px] rounded-full border sm:block",
              role.status === "active"
                ? "border-ok bg-ok shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-ok)_18%,transparent)]"
                : "border-line-strong bg-surface",
            )}
          />

          <article className="rr-panel rr-panel-hover overflow-hidden">
            <div className="rr-titlebar justify-between">
              <span className="flex items-center gap-2">
                <StatusDot signal={role.status === "active" ? "ok" : "dim"} />
                <span className={role.status === "active" ? "text-ok" : "text-dim"}>
                  {role.status === "active" ? "active ownership" : "completed"}
                </span>
              </span>
              <span className="font-mono text-[10.5px] normal-case tracking-normal text-muted">
                {role.period}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                {role.service}
              </h3>
              <p className="mt-1.5 font-mono text-[11.5px] text-muted">
                {role.org} · {role.location} · {role.scope}
              </p>

              <ul className="mt-4 space-y-2">
                {role.ownership.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line-strong" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
                {role.signals.map((signal) => (
                  <div key={signal.label} className="bg-elevated/50 px-3 py-2.5">
                    <p className="font-mono text-[13px] text-ok">{signal.value}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-dim">
                      {signal.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </ol>
  );
}
