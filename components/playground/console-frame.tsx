interface ConsoleFrameProps {
  title: string;
  meta: string;
  children: React.ReactNode;
}

export function ConsoleFrame({ title, meta, children }: ConsoleFrameProps) {
  return (
    <div className="overflow-hidden rounded border border-line bg-subtle">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-accent" />
        <span className="size-2 rounded-full bg-accent-deep" />
        <span className="size-2 rounded-full bg-ink-muted" />
        <span className="ml-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">{title}</span>
        <span className="ml-auto font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">{meta}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}
