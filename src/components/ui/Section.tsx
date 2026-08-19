import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  kicker?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  index,
  title,
  kicker,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative border-t border-line px-5 py-20 sm:px-8 md:py-28",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <div className="flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
            <span className="text-ok">{index}</span>
            <span className="h-px w-8 bg-line-strong" />
            <span>{kicker ?? id}</span>
          </div>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-fg md:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted">
              {description}
            </p>
          ) : null}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
