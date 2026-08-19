"use client";

import { useCycle } from "@/lib/hooks";
import { cn, seeded, sparkPath } from "@/lib/utils";
import { useMemo } from "react";

type Hop = {
  label: string;
  meta: string;
  ms: number;
};

const hops: Hop[] = [
  { label: "User Traffic", meta: "client · edge pop", ms: 0 },
  { label: "CDN / Load Balancer", meta: "edge cache · WAF · TLS", ms: 12 },
  { label: "Frontend (Next.js)", meta: "server components · SSR", ms: 34 },
  { label: "API Gateway", meta: "authn/z · rate limit", ms: 8 },
  { label: "Microservices", meta: "kubernetes · 3 replicas", ms: 46 },
  { label: "Databases / Cache", meta: "postgres · redis", ms: 19 },
  { label: "Observability Stack", meta: "metrics · logs · traces", ms: 3 },
  { label: "Cloud Infrastructure", meta: "aws · azure · gcp", ms: 0 },
];

const total = hops.reduce((sum, h) => sum + h.ms, 0);

export function RequestFlow() {
  const active = useCycle(hops.length, 820);

  const latency = useMemo(() => {
    const rand = seeded(20260819);
    return Array.from({ length: 44 }, () => 96 + Math.round(rand() * 48));
  }, []);

  return (
    <div className="rr-panel relative overflow-hidden">
      <div className="rr-scan" />
      <div className="rr-titlebar justify-between">
        <span className="flex items-center gap-2">
          <span className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full bg-crit/70" />
            <i className="h-2 w-2 rounded-full bg-warn/70" />
            <i className="h-2 w-2 rounded-full bg-ok/70" />
          </span>
          <span className="ml-1">live request trace</span>
        </span>
        <span className="font-mono text-[10.5px] normal-case tracking-normal text-muted">
          GET / · 200 OK
        </span>
      </div>

      <ol className="relative px-4 py-4 sm:px-5">
        {hops.map((hop, i) => {
          const state =
            i < active ? "done" : i === active ? "active" : "pending";
          const isLast = i === hops.length - 1;

          return (
            <li key={hop.label} className="relative grid grid-cols-[22px_1fr_auto] items-start gap-3 pb-3 last:pb-0">
              {/* Connector rail */}
              <div className="relative flex h-full justify-center pt-1.5">
                {!isLast ? (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-4 bottom-[-6px] w-px transition-colors duration-500",
                      i < active ? "bg-ok/45" : "bg-line",
                    )}
                  />
                ) : null}
                <span
                  aria-hidden
                  className={cn(
                    "relative z-10 h-[9px] w-[9px] shrink-0 rounded-full border transition-all duration-300",
                    state === "active" &&
                      "border-ok bg-ok shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-ok)_20%,transparent)]",
                    state === "done" && "border-ok/50 bg-ok/40",
                    state === "pending" && "border-line-strong bg-surface",
                  )}
                />
              </div>

              <div className="min-w-0">
                <p
                  className={cn(
                    "truncate text-[13px] transition-colors duration-300",
                    state === "active"
                      ? "text-fg"
                      : state === "done"
                        ? "text-muted"
                        : "text-dim",
                  )}
                >
                  {hop.label}
                </p>
                <p className="truncate font-mono text-[10.5px] text-dim">
                  {hop.meta}
                </p>
              </div>

              <span
                className={cn(
                  "pt-0.5 font-mono text-[11px] tabular-nums transition-colors duration-300",
                  state === "active" ? "text-ok" : "text-dim",
                )}
              >
                {hop.ms > 0 ? `${hop.ms}ms` : "—"}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Span waterfall — the same trace, viewed as durations */}
      <div className="border-t border-line px-4 py-4 sm:px-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
          <span>span waterfall</span>
          <span className="normal-case tracking-normal text-muted">
            {total}ms total
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          {hops
            .filter((h) => h.ms > 0)
            .map((hop, i) => {
              const maxMs = Math.max(...hops.map((h) => h.ms));
              const width = (hop.ms / maxMs) * 100;
              const reached = active >= i + 1;
              return (
                <div key={hop.label} className="flex items-center gap-2">
                  <span className="w-[86px] shrink-0 truncate font-mono text-[10px] text-dim">
                    {hop.label.split(" ")[0].toLowerCase()}
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-elevated">
                    <span
                      className={cn(
                        "block h-full rounded-full transition-all duration-700 ease-out",
                        reached ? "bg-ok/70" : "bg-line-strong",
                      )}
                      style={{ width: reached ? `${width}%` : "0%" }}
                    />
                  </span>
                  <span className="w-9 shrink-0 text-right font-mono text-[10px] tabular-nums text-dim">
                    {hop.ms}
                  </span>
                </div>
              );
            })}
        </div>
      </div>

      {/* Latency sparkline */}
      <div className="flex items-center gap-4 border-t border-line px-4 py-3 sm:px-5">
        <div className="shrink-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
            p95 latency
          </p>
          <p className="font-mono text-[15px] text-fg tabular-nums">
            {latency[latency.length - 1]}
            <span className="text-[11px] text-dim">ms</span>
          </p>
        </div>
        <svg
          viewBox="0 0 220 40"
          preserveAspectRatio="none"
          className="h-10 flex-1"
          aria-hidden
        >
          <path
            d={sparkPath(latency, 220, 40)}
            fill="none"
            stroke="var(--color-ok)"
            strokeWidth="1.4"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="shrink-0 rounded border border-ok/30 bg-ok/10 px-1.5 py-0.5 font-mono text-[10px] text-ok">
          SLO OK
        </span>
      </div>
    </div>
  );
}
