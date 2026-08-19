"use client";

import { archNodes } from "@/content/architecture";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Label, StatusDot } from "../ui/primitives";

const detailBlocks = [
  { key: "scaling", title: "Scaling strategy", tone: "info" },
  { key: "failure", title: "Failure handling", tone: "crit" },
  { key: "monitoring", title: "Monitoring approach", tone: "ok" },
  { key: "security", title: "Security model", tone: "violet" },
] as const;

export function TopologyExplorer() {
  const [activeId, setActiveId] = useState(archNodes[5].id);
  const active = archNodes.find((n) => n.id === activeId) ?? archNodes[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8">
      {/* Topology rail */}
      <div className="rr-panel overflow-hidden">
        <div className="rr-titlebar justify-between">
          <span>request path · top to bottom</span>
          <span className="font-mono text-[10px] normal-case tracking-normal text-dim">
            select a layer
          </span>
        </div>

        <ol className="p-3 sm:p-4">
          {archNodes.map((node, i) => {
            const isActive = node.id === activeId;
            const isFirst = i === 0;
            const isLast = i === archNodes.length - 1;
            const activeIndex = archNodes.findIndex((n) => n.id === activeId);
            const traversed = i <= activeIndex;
            return (
              <li key={node.id} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "group grid w-full grid-cols-[26px_1fr_auto] items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors",
                    isActive ? "bg-elevated" : "hover:bg-elevated/50",
                  )}
                >
                  <span className="relative flex h-full justify-center">
                    {/* Continuous rail: each row draws its own segment */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute w-px transition-colors duration-300",
                        isFirst ? "top-1/2" : "top-0",
                        isLast ? "bottom-1/2" : "bottom-0",
                        traversed ? "bg-ok/40" : "bg-line-strong/60",
                      )}
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "relative z-10 grid h-6 w-6 place-items-center rounded-md border font-mono text-[9.5px] transition-colors",
                        isActive
                          ? "border-ok bg-ok/15 text-ok"
                          : "border-line-strong bg-surface text-dim group-hover:text-muted",
                      )}
                    >
                      {node.layer}
                    </span>
                  </span>

                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block truncate text-[13.5px] transition-colors",
                        isActive ? "text-fg" : "text-muted",
                      )}
                    >
                      {node.component}
                    </span>
                    <span className="block truncate font-mono text-[10.5px] text-dim">
                      {node.tech}
                    </span>
                  </span>

                  {isActive ? (
                    <span className="text-ok">
                      <StatusDot />
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-line-strong">
                      ›
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Layer detail */}
      <div className="rr-panel h-fit overflow-hidden lg:sticky lg:top-28">
        <div className="rr-titlebar justify-between">
          <span className="flex items-center gap-2">
            <StatusDot />
            layer detail
          </span>
          <span className="font-mono text-[10.5px] normal-case tracking-normal text-ok">
            {active.layer}
          </span>
        </div>

        <div className="border-b border-line px-5 py-5">
          <h3 className="text-xl font-semibold tracking-tight text-fg">
            {active.component}
          </h3>
          <p className="mt-1 font-mono text-[11.5px] text-dim">{active.tech}</p>
        </div>

        <dl className="divide-y divide-line">
          {detailBlocks.map((block) => (
            <div key={block.key} className="px-5 py-4">
              <dt className="flex items-center gap-2">
                <StatusDot signal={block.tone} />
                <Label>{block.title}</Label>
              </dt>
              <dd className="mt-2 text-[13.5px] leading-relaxed text-muted">
                {active[block.key]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
