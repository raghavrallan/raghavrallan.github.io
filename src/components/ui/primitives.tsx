import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const signalColor = {
  ok: "text-ok",
  info: "text-info",
  warn: "text-warn",
  crit: "text-crit",
  violet: "text-violet",
  dim: "text-dim",
} as const;

export type Signal = keyof typeof signalColor;

export function StatusDot({
  signal = "ok",
  className,
}: {
  signal?: Signal;
  className?: string;
}) {
  return (
    <span className={cn(signalColor[signal], className)}>
      <span className="rr-dot" />
    </span>
  );
}

export function Chip({
  children,
  signal,
  className,
}: {
  children: ReactNode;
  signal?: Signal;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-line bg-elevated/60 px-2 py-0.5 font-mono text-[11px] tracking-wide",
        signal ? signalColor[signal] : "text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.16em] text-dim",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Rule({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-px w-full bg-gradient-to-r from-line via-line-strong to-transparent",
        className,
      )}
    />
  );
}

/** Panel title bar, styled like a console window header. */
export function TitleBar({
  label,
  right,
  signal,
}: {
  label: string;
  right?: ReactNode;
  signal?: Signal;
}) {
  return (
    <div className="rr-titlebar justify-between">
      <span className="flex items-center gap-2">
        {signal ? <StatusDot signal={signal} /> : null}
        {label}
      </span>
      {right ? <span className="normal-case tracking-normal">{right}</span> : null}
    </div>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={cn("h-3.5 w-3.5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
