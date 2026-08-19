"use client";

import { capabilities } from "@/content/capabilities";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { StatusDot } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";

const accent = {
  ok: "text-ok",
  info: "text-info",
  violet: "text-violet",
  warn: "text-warn",
} as const;

export function CapabilityGrid() {
  const [open, setOpen] = useState<string[]>([capabilities[0].id]);

  const toggle = (id: string) =>
    setOpen((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      {capabilities.map((cap, i) => {
        const isOpen = open.includes(cap.id);
        return (
          <Reveal key={cap.id} delay={i * 45}>
            <article className="rr-panel rr-panel-hover overflow-hidden">
              <button
                type="button"
                onClick={() => toggle(cap.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start gap-3 px-4 py-4 text-left sm:px-5"
              >
                <span className={cn("mt-1.5", accent[cap.signal])}>
                  <StatusDot signal={cap.signal} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-medium text-fg">
                    {cap.title}
                  </span>
                  <span className="mt-1 block font-mono text-[11.5px] text-dim">
                    {cap.tagline}
                  </span>
                </span>
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden
                  className={cn(
                    "mt-1 h-4 w-4 shrink-0 text-dim transition-transform duration-300",
                    isOpen && "rotate-180",
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m4 6 4 4 4-4" />
                </svg>
              </button>

              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-line px-4 py-4 sm:px-5">
                    <p className="text-[14px] leading-relaxed text-muted">
                      {cap.detail}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {cap.practices.map((practice) => (
                        <li
                          key={practice}
                          className="flex gap-2.5 font-mono text-[12px] leading-relaxed text-dim"
                        >
                          <span className={cn("select-none", accent[cap.signal])}>
                            ▸
                          </span>
                          <span className="text-muted">{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
