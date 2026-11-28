"use client";

import { useEffect, useRef, useState } from "react";
import { ConsoleFrame } from "@/components/playground/console-frame";

const stages = ["COMMIT", "BUILD", "TESTS", "SCAN", "DEPLOY"] as const;
type StageName = (typeof stages)[number];
type StageState = "Ready" | "Running" | "Passed";

const logs: Record<StageName, string> = {
  COMMIT: "$ git push origin release/v2.4.1",
  BUILD: "> docker build .  cache hit",
  TESTS: "> test suite passed",
  SCAN: "> trivy image  no high or critical findings",
  DEPLOY: "> rollout status deployment/api  Amazon EKS healthy",
};

export function PipelineSimulator() {
  const [states, setStates] = useState<StageState[]>(stages.map(() => "Ready"));
  const [lines, setLines] = useState<string[]>([
    "$ git push origin release/v2.4.1",
    "> runner awaiting execution trigger...",
  ]);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const active = timers;
    return () => {
      for (const id of active.current) window.clearTimeout(id);
    };
  }, []);

  function trigger() {
    if (running) return;
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
    setRunning(true);
    setElapsed(0);
    setStates(stages.map(() => "Ready"));
    setLines(["$ git push origin release/v2.4.1", "> runner claimed the job"]);

    const started = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepMs = reduced ? 0 : 700;

    stages.forEach((stage, index) => {
      const startId = window.setTimeout(() => {
        setStates((current) =>
          current.map((value, item) => {
            if (item < index) return "Passed";
            if (item === index) return "Running";
            return value;
          }),
        );
        setLines((current) => [...current, logs[stage]]);
        setElapsed(Number(((performance.now() - started) / 1000).toFixed(1)));
      }, stepMs * index);

      const doneId = window.setTimeout(() => {
        setStates((current) => current.map((value, item) => (item <= index ? "Passed" : value)));
        setElapsed(Number(((performance.now() - started) / 1000).toFixed(1)));
        if (index === stages.length - 1) {
          setLines((current) => [...current, "> pipeline complete"]);
          setRunning(false);
        }
      }, stepMs * index + (reduced ? 0 : 420));

      timers.current.push(startId, doneId);
    });
  }

  return (
    <article className="bento p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-headline-sm text-ink">CI/CD Pipeline Simulator</h3>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">Runner // docker_gha</p>
      </div>
      <p className="mt-3 text-ink-soft">
        Simulate end-to-end containerized continuous integration, automated vulnerability scanning with Trivy, and
        deployment to Amazon EKS.
      </p>
      <ol className="mt-4 grid grid-cols-5 gap-2">
        {stages.map((stage, index) => (
          <li key={stage} className="border border-line bg-subtle px-2 py-2 text-center">
            <p className="font-mono text-[0.6875rem] text-ink-muted">{`0${index + 1}`}</p>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink">{stage}</p>
            <p className={states[index] === "Passed" ? "text-accent-deep" : "text-ink-soft"}>{states[index]}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4">
        <ConsoleFrame title="Actions log" meta={`Execution: ${elapsed.toFixed(1)}s`}>
          <pre className="overflow-x-auto font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap text-ink">
            {lines.join("\n")}
          </pre>
        </ConsoleFrame>
      </div>
      <button type="button" className="btn btn-primary mt-4" onClick={trigger} disabled={running}>
        {running ? "Running" : "Trigger Pipeline"}
      </button>
    </article>
  );
}
