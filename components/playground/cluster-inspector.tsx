"use client";

import { useState } from "react";

export function ClusterInspector() {
  const [spike, setSpike] = useState(false);
  const replicas = spike ? 6 : 2;
  const rps = spike ? 940 : 120;
  const cpu = spike ? 78 : 24;
  const slots = Array.from({ length: 6 }, (_, index) => index < replicas);

  return (
    <article className="bento p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-headline-sm text-ink">Kubernetes Cluster Inspector</h3>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">HPA // CPU_TARGET: 75%</p>
      </div>
      <p className="mt-3 text-ink-soft">
        Simulate traffic surges causing Horizontal Pod Autoscaling (HPA) to expand active microservice instances
        across worker nodes.
      </p>
      <div className="mt-4 border border-line bg-subtle p-4">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink">Node_pool_01 (4 vCPU, 16GB)</p>
        <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">
          {replicas} Active Replicas
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {slots.map((active, index) => (
            <li
              key={index}
              className={`border px-2 py-3 text-center font-mono text-[0.6875rem] uppercase tracking-[0.06em] ${
                active ? "border-accent bg-tint text-accent-deep" : "border-line bg-surface text-ink-muted"
              }`}
            >
              {active ? `pod-${index + 1}` : "idle"}
            </li>
          ))}
        </ul>
        <dl className="mt-4 grid grid-cols-2 gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.06em]">
          <div>
            <dt className="text-ink-muted">Current RPS</dt>
            <dd className="mt-1 text-ink">{rps} req/s</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Cluster CPU Load</dt>
            <dd className="mt-1 text-ink">{cpu}%</dd>
          </div>
        </dl>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary" onClick={() => setSpike((value) => !value)}>
          {spike ? "Release Traffic" : "Simulate Traffic Spike"}
        </button>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">Auto-heal: on</p>
      </div>
    </article>
  );
}
