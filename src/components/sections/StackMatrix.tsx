"use client";

import { skillGroups } from "@/content/skills";
import { systems } from "@/content/systems";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Label, StatusDot } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";

const systemName = (id: string) =>
  systems.find((s) => s.id === id)?.name ?? id;

export function StackMatrix() {
  const [selected, setSelected] = useState<string | null>("Kubernetes");

  const activeSkill = skillGroups
    .flatMap((group) => group.skills)
    .find((skill) => skill.name === selected);

  return (
    <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
      {skillGroups.map((group, i) => (
        <Reveal key={group.id} delay={i * 40}>
          <section className="rr-panel h-full overflow-hidden">
            <div className="rr-titlebar justify-between">
              <span className="flex items-center gap-2">
                <StatusDot />
                {group.title}
              </span>
              <span className="font-mono text-[10px] normal-case tracking-normal text-dim">
                {group.kind}
              </span>
            </div>

            <div className="p-4">
              <p className="text-[13px] leading-relaxed text-muted">
                {group.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => {
                  const isSelected = selected === skill.name;
                  const linked = skill.usedIn.length > 0;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() =>
                        setSelected(isSelected ? null : skill.name)
                      }
                      aria-pressed={isSelected}
                      className={cn(
                        "rounded-md border px-2 py-1 font-mono text-[11.5px] transition-colors",
                        isSelected
                          ? "border-ok bg-ok/10 text-ok"
                          : linked
                            ? "border-line bg-elevated/60 text-muted hover:border-line-strong hover:text-fg"
                            : "border-line bg-elevated/30 text-dim",
                      )}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>

              {activeSkill &&
              group.skills.some((s) => s.name === activeSkill.name) ? (
                <div className="mt-4 rounded-lg border border-ok/25 bg-ok/[0.06] p-3">
                  <Label className="text-ok">run in production at</Label>
                  {activeSkill.usedIn.length > 0 ? (
                    <ul className="mt-2 space-y-1">
                      {activeSkill.usedIn.map((id) => (
                        <li key={id}>
                          <a
                            href="#systems"
                            className="font-mono text-[11.5px] text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ok"
                          >
                            {systemName(id)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 font-mono text-[11.5px] text-dim">
                      Working knowledge — not yet owned in a production system
                      listed here.
                    </p>
                  )}
                </div>
              ) : null}
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
