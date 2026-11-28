"use client";

import { useState } from "react";
import { profile } from "@/lib/content";
import { inquirySchema } from "@/lib/inquiry";
import type { InquiryInput, InquiryState } from "@/lib/types";

const initialState: InquiryState = { status: "idle", message: "", fieldErrors: {} };

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

function fieldErrors(
  error: { issues: { path: PropertyKey[]; message: string }[] },
): InquiryState["fieldErrors"] {
  const errors: InquiryState["fieldErrors"] = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof InquiryInput] = issue.message;
    }
  }
  return errors;
}

function mailHref(input: InquiryInput): string {
  const subject = encodeURIComponent(input.topic);
  const body = encodeURIComponent(
    `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
  );
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const [state, setState] = useState<InquiryState>(initialState);
  const [draftHref, setDraftHref] = useState<string | null>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = inquirySchema.safeParse({
      name: text(formData.get("name")),
      email: text(formData.get("email")),
      topic: text(formData.get("topic")),
      message: text(formData.get("message")),
    });

    if (!parsed.success) {
      setDraftHref(null);
      setState({
        status: "error",
        message: "Check the fields and send again.",
        fieldErrors: fieldErrors(parsed.error),
      });
      return;
    }

    const href = mailHref(parsed.data);
    setDraftHref(href);
    window.location.href = href;
    setState({
      status: "success",
      message: `Your mail app should open with this note addressed to ${profile.email}. Send it from there.`,
      fieldErrors: {},
    });
  }

  if (state.status === "success" && draftHref) {
    return (
      <div className="border border-line bg-tint p-6" role="status">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">Draft ready</p>
        <h3 className="mt-3 font-display text-headline-sm text-ink">Message ready</h3>
        <p className="mt-3 text-ink-soft">{state.message}</p>
        <a href={draftHref} className="btn btn-primary mt-5">
          Open mail draft
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <Field id="name" name="name" label="Your Name" error={state.fieldErrors.name} autoComplete="name" />
      <Field
        id="email"
        name="email"
        label="Your Email"
        type="email"
        error={state.fieldErrors.email}
        autoComplete="email"
      />
      <Field id="topic" name="topic" label="Project Topic / Inquiry" error={state.fieldErrors.topic} />
      <div>
        <label htmlFor="message" className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
          Architecture Scope / Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          aria-invalid={state.fieldErrors.message ? true : undefined}
          aria-describedby={state.fieldErrors.message ? "message-error" : undefined}
          className="mt-2 w-full rounded border border-line bg-surface px-3 py-3 text-ink"
        />
        {state.fieldErrors.message ? (
          <p id="message-error" className="mt-1 text-[0.8125rem] text-accent-deep">
            {state.fieldErrors.message}
          </p>
        ) : null}
      </div>
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
        All fields strictly processed.
      </p>
      {state.status === "error" && state.message ? (
        <p role="alert" className="text-[0.8125rem] text-accent-deep">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary w-fit">
        Send Message
      </button>
    </form>
  );
}

interface FieldProps {
  id: string;
  name: string;
  label: string;
  error?: string;
  type?: "text" | "email";
  autoComplete?: string;
}

function Field({ id, name, label, error, type = "text", autoComplete }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 h-11 w-full rounded border border-line bg-surface px-3 text-ink"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-[0.8125rem] text-accent-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}
