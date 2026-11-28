"use client";

import { useEffect, useRef, useState } from "react";

const stages = ["QUERY", "VECTOR DB", "LLM SYNTH", "OUTPUT"] as const;
const answer =
  "Retrieved architecture notes. Least-privilege IAM, durable remote state, and private subnets score highest for this prompt.";

export function RagWorkflow() {
  const [active, setActive] = useState(-1);
  const [output, setOutput] = useState("> Pipeline idle. Click \"Run AI Pipeline\" to stream tokens.");
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const activeTimers = timers;
    return () => {
      for (const id of activeTimers.current) window.clearTimeout(id);
    };
  }, []);

  function run() {
    if (running) return;
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
    setRunning(true);
    setActive(0);
    setOutput("> embedding query...");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    stages.forEach((_, index) => {
      const id = window.setTimeout(() => setActive(index), reduced ? 0 : 280 * index);
      timers.current.push(id);
    });

    if (reduced) {
      setOutput(answer);
      setRunning(false);
      return;
    }

    let cursor = 0;
    const stream = window.setInterval(() => {
      cursor += 3;
      setOutput(answer.slice(0, cursor));
      if (cursor >= answer.length) {
        window.clearInterval(stream);
        setRunning(false);
      }
    }, 30);
    timers.current.push(stream);
  }

  return (
    <article className="bento p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-headline-sm text-ink">AI Engineering &amp; RAG Workflow</h3>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">Embed // text-embed-3</p>
      </div>
      <p className="mt-3 text-ink-soft">
        Observe vector search index retrieval, prompt enhancement, and token synthesis with deterministic safety
        checks.
      </p>
      <ol className="mt-4 grid grid-cols-4 gap-2">
        {stages.map((stage, index) => (
          <li
            key={stage}
            className={`border px-2 py-3 text-center font-mono text-[0.6875rem] uppercase tracking-[0.06em] ${
              index <= active ? "border-accent bg-tint text-accent-deep" : "border-line bg-subtle text-ink-muted"
            }`}
          >
            {stage}
          </li>
        ))}
      </ol>
      <pre className="mt-4 min-h-24 border border-line bg-subtle p-4 font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap text-ink">
        {output}
      </pre>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary" onClick={run} disabled={running}>
          {running ? "Streaming" : "Run AI Pipeline"}
        </button>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
          {active >= 1 ? "Cosine sim: 0.941" : "Cosine sim: —"}
        </p>
      </div>
    </article>
  );
}
