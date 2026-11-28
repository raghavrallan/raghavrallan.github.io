"use client";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-muted">
        System core
      </p>
      <h1 className="mt-3 font-display text-headline-md text-ink">This view failed to render.</h1>
      <p className="mt-3 max-w-md text-ink-soft">
        The portfolio could not be prepared. Retry the page, or write directly to raghavrallan80@gmail.com.
      </p>
      <button type="button" onClick={reset} className="btn btn-primary mt-6">
        Try again
      </button>
    </main>
  );
}
