"use client";

import { systemCategories, systems } from "@/content/systems";
import type { SystemProject } from "@/content/types";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { CaseStudyDialog } from "../system/CaseStudyDialog";
import { healthSignal, healthText } from "../system/health";
import { RepoLinks } from "../system/RepoLinks";
import { Arrow, Chip, StatusDot } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";

export function SystemsBoard() {
  const [selected, setSelected] = useState<SystemProject | null>(null);
  const [category, setCategory] = useState<string>("All");

  const visible =
    category === "All"
      ? systems
      : systems.filter((system) => system.category === category);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-1.5">
        {systemCategories.map((option) => {
          const isActive = option === category;
          const count =
            option === "All"
              ? systems.length
              : systems.filter((s) => s.category === option).length;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setCategory(option)}
              aria-pressed={isActive}
              className={cn(
                "rounded-md border px-2.5 py-1.5 font-mono text-[11.5px] transition-colors",
                isActive
                  ? "border-ok bg-ok/10 text-ok"
                  : "border-line bg-elevated/50 text-dim hover:border-line-strong hover:text-muted",
              )}
            >
              {option}
              <span className="ml-1.5 text-[10px] opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        {visible.map((system, i) => {
          const signal = healthSignal[system.health];
          return (
            <Reveal key={system.id} delay={i * 45}>
              <article className="rr-panel rr-panel-hover flex h-full flex-col">
                <div className="rr-titlebar justify-between">
                  <span className="flex items-center gap-2">
                    <StatusDot signal={signal} />
                    <span className={healthText[system.health]}>
                      {system.health}
                    </span>
                    <span className="text-line-strong">/</span>
                    <span>{system.category}</span>
                  </span>
                  <span className="font-mono text-[10.5px] normal-case tracking-normal text-dim">
                    {system.period}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight text-fg">
                        {system.name}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ok">
                        {system.type}
                      </p>
                    </div>
                    <RepoLinks links={system.links} />
                  </div>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                    {system.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {system.capabilities.slice(0, 4).map((capability) => (
                      <li
                        key={capability}
                        className="flex gap-2 text-[12.5px] leading-relaxed text-dim"
                      >
                        <span className="select-none text-line-strong">·</span>
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Request path through the system, at a glance */}
                  <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-elevated/30 p-2.5">
                    {system.flow.map((node, index) => (
                      <span key={node.label} className="flex items-center gap-1.5">
                        <span className="font-mono text-[10.5px] text-muted">
                          {node.label}
                        </span>
                        {index < system.flow.length - 1 ? (
                          <span className="font-mono text-[10px] text-line-strong">
                            →
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {system.stack.slice(0, 7).map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                    {system.stack.length > 7 ? (
                      <Chip signal="dim">+{system.stack.length - 7}</Chip>
                    ) : null}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
                    <span className="font-mono text-[11px] text-dim">
                      {system.org}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(system)}
                      className="group inline-flex items-center gap-2 rounded-md border border-line-strong px-3 py-1.5 font-mono text-[11.5px] text-muted transition-colors hover:border-ok hover:text-ok"
                    >
                      open case study
                      <Arrow className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <CaseStudyDialog system={selected} onClose={() => setSelected(null)} />
    </>
  );
}
