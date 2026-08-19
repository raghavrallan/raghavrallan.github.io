"use client";

import type { SystemProject } from "@/content/types";
import { useScrollLock } from "@/lib/hooks";
import { useEffect, useRef } from "react";
import { Chip, Label, StatusDot } from "../ui/primitives";
import { healthSignal, healthText } from "./health";
import { RepoLinks } from "./RepoLinks";

function Block({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line px-5 py-6 sm:px-7">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] text-ok">{index}</span>
        <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
          {title}
        </h4>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function CaseStudyDialog({
  system,
  onClose,
}: {
  system: SystemProject | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(Boolean(system));

  useEffect(() => {
    if (!system) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [system, onClose]);

  if (!system) return null;
  const signal = healthSignal[system.health];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${system.name} case study`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="rr-panel my-4 w-full max-w-4xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-panel/95 px-5 py-4 backdrop-blur sm:px-7">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">
              <StatusDot signal={signal} />
              <span className={healthText[system.health]}>{system.health}</span>
              <span className="text-line-strong">/</span>
              <span>{system.type}</span>
            </div>
            <h3 className="mt-2 truncate text-xl font-semibold tracking-tight text-fg sm:text-2xl">
              {system.name}
            </h3>
            <p className="mt-1 font-mono text-[11.5px] text-dim">
              {system.org} · {system.period}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <RepoLinks links={system.links} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-line text-muted transition-colors hover:border-crit hover:text-crit"
              aria-label="Close case study"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M3.7 3 13 12.3l-.7.7L3 4.4z M12.3 3l.7.7L4.4 13l-.7-.7z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <p className="text-[14.5px] leading-relaxed text-muted">
            {system.summary}
          </p>
        </div>

        <Block index="01" title="Problem · what was failing">
          <ul className="space-y-2.5">
            {system.caseStudy.problem.map((item) => (
              <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-crit" />
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <Block index="02" title="Engineering ownership">
          <ul className="space-y-2.5">
            {system.caseStudy.ownership.map((item) => (
              <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ok" />
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <Block index="03" title="Architecture">
          <ol className="space-y-0">
            {system.flow.map((node, i) => (
              <li key={node.label} className="relative grid grid-cols-[20px_1fr] gap-3 pb-4 last:pb-0">
                <div className="relative flex justify-center pt-1.5">
                  {i < system.flow.length - 1 ? (
                    <span className="absolute top-3.5 bottom-[-16px] w-px bg-line" />
                  ) : null}
                  <span className="relative z-10 h-2 w-2 rounded-full border border-info bg-info/30" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[12.5px] text-fg">{node.label}</p>
                  <p className="font-mono text-[11px] text-dim">{node.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block index="04" title="Reliability design">
          <div className="grid gap-3 md:grid-cols-3">
            {(
              [
                ["Failover", system.caseStudy.reliability.failover, "ok"],
                ["Scaling", system.caseStudy.reliability.scaling, "info"],
                [
                  "Observability",
                  system.caseStudy.reliability.observability,
                  "violet",
                ],
              ] as const
            ).map(([title, body, tone]) => (
              <div key={title} className="rounded-lg border border-line bg-elevated/40 p-4">
                <div className="flex items-center gap-2">
                  <StatusDot signal={tone} />
                  <Label>{title}</Label>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block index="05" title="Service level objectives">
          <div className="overflow-hidden rounded-lg border border-line">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-line bg-elevated/50 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
                  <th className="px-4 py-2.5 font-normal">Indicator</th>
                  <th className="px-4 py-2.5 font-normal">Target</th>
                  <th className="px-4 py-2.5 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {system.slos.map((slo) => (
                  <tr key={slo.name} className="border-b border-line last:border-0">
                    <td className="px-4 py-2.5 text-[13px] text-muted">{slo.name}</td>
                    <td className="px-4 py-2.5 font-mono text-[12px] text-fg">{slo.target}</td>
                    <td className="px-4 py-2.5">
                      <Chip signal="ok">{slo.observed}</Chip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>

        <Block index="06" title="Delivery pipeline">
          <div className="flex flex-wrap items-stretch gap-2">
            {system.caseStudy.pipeline.map((stage, i) => (
              <div key={`${stage.stage}-${i}`} className="flex items-stretch gap-2">
                <div className="min-w-[128px] flex-1 rounded-lg border border-line bg-elevated/40 px-3 py-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ok">
                    {stage.stage}
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-muted">
                    {stage.detail}
                  </p>
                </div>
                {i < system.caseStudy.pipeline.length - 1 ? (
                  <span className="hidden self-center font-mono text-dim sm:block">
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </Block>

        <Block index="07" title="Engineering challenges">
          <div className="space-y-3">
            {system.caseStudy.challenges.map((challenge) => (
              <div key={challenge.title} className="rounded-lg border border-line bg-elevated/30 p-4">
                <p className="flex items-center gap-2 text-[13.5px] font-medium text-fg">
                  <span className="text-warn">⚠</span>
                  {challenge.title}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {challenge.detail}
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block index="08" title="Outcome">
          <ul className="space-y-2.5">
            {system.caseStudy.outcome.map((item) => (
              <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                <span className="mt-1.5 font-mono text-ok">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {system.stack.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </div>
        </Block>
      </div>
    </div>
  );
}
