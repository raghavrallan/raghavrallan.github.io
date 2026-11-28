"use client";

import { useId, useRef } from "react";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <article className="bento flex h-full flex-col p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">{project.index}</p>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">{project.category}</p>
      </div>
      <h3 className="mt-4 font-display text-headline-sm text-ink">{project.title}</h3>
      <p className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-soft">{project.role}</p>
      <p className="mt-4 text-ink-soft">{project.summary}</p>
      <div className="mt-5 border border-line bg-subtle p-4">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">{project.flowLabel}</p>
        <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink">{project.flowTitle}</p>
        <ol className="mt-3 grid grid-cols-2 gap-2">
          {project.steps.map((step, index) => (
            <li key={step} className="border border-line bg-surface px-2 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink">
              {`0${index + 1} ${step}`}
            </li>
          ))}
        </ol>
      </div>
      <ul className="mt-4 space-y-2 text-[0.8125rem] text-ink-soft">
        {project.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <span key={tool} className="chip chip-accent">
            {tool}
          </span>
        ))}
      </div>
      <button type="button" className="btn btn-accent mt-6 w-fit" onClick={() => dialogRef.current?.showModal()}>
        Inspect Architecture
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">
                {project.category}
              </p>
              <h4 id={titleId} className="mt-2 font-display text-headline-sm text-ink">
                {project.title}
              </h4>
            </div>
            <button type="button" className="btn btn-secondary" onClick={() => dialogRef.current?.close()}>
              Close
            </button>
          </div>
          <p className="mt-4 text-ink-soft">{project.summary}</p>
          <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
            {project.flowTitle}
          </p>
          <ol className="mt-3 space-y-2">
            {project.steps.map((step, index) => (
              <li key={step} className="flex items-center gap-3 font-mono text-[0.8125rem] text-ink">
                <span className="text-accent">{`0${index + 1}`}</span>
                {step}
              </li>
            ))}
          </ol>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </dialog>
    </article>
  );
}
