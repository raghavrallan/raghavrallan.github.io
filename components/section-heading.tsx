interface SectionHeadingProps {
  index: string;
  title: string;
  body?: string;
}

export function SectionHeading({ index, title, body }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-muted">
        {index}
      </p>
      <h2 className="mt-3 font-display text-[1.875rem] font-semibold leading-[2.25rem] tracking-[-0.02em] text-ink md:text-headline-lg">
        {title}
      </h2>
      {body ? <p className="mt-4 max-w-2xl text-[1.0625rem] leading-7 text-ink-soft">{body}</p> : null}
    </div>
  );
}
