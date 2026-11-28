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

interface FormSubmitResponse {
  success?: string | boolean;
  message?: string;
}

export function ContactForm() {
  const [state, setState] = useState<InquiryState>(initialState);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const honeypot = text(formData.get("_honey"));
    const parsed = inquirySchema.safeParse({
      name: text(formData.get("name")),
      email: text(formData.get("email")),
      topic: text(formData.get("topic")),
      message: text(formData.get("message")),
    });

    if (!parsed.success) {
      setState({
        status: "error",
        message: "Check the fields and send again.",
        fieldErrors: fieldErrors(parsed.error),
      });
      return;
    }

    if (honeypot) {
      setState({
        status: "success",
        message: "Thank you. Raghav Rallan will review your architecture specifications and reply promptly.",
        fieldErrors: {},
      });
      return;
    }

    setPending(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          topic: parsed.data.topic,
          message: parsed.data.message,
          _subject: `Portfolio: ${parsed.data.topic}`,
          _template: "table",
          _replyto: parsed.data.email,
          _captcha: "false",
          _honey: "",
        }),
      });
      const payload = (await response.json()) as FormSubmitResponse;
      const accepted = response.ok && (payload.success === true || payload.success === "true");
      const queuedForActivation = /activat/i.test(payload.message ?? "");
      if (!accepted && !queuedForActivation) {
        setState({
          status: "error",
          message: payload.message || "The message could not be sent. Email raghavrallan80@gmail.com directly.",
          fieldErrors: {},
        });
        return;
      }
      setState({
        status: "success",
        message: "Thank you. Raghav Rallan will review your architecture specifications and reply promptly.",
        fieldErrors: {},
      });
    } catch {
      setState({
        status: "error",
        message: "The message could not be sent. Email raghavrallan80@gmail.com directly.",
        fieldErrors: {},
      });
    } finally {
      setPending(false);
    }
  }

  if (state.status === "success") {
    return (
      <div className="border border-line bg-tint p-6" role="status">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">Message received</p>
        <h3 className="mt-3 font-display text-headline-sm text-ink">Message Received!</h3>
        <p className="mt-3 text-ink-soft">{state.message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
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
      <button type="submit" className="btn btn-primary w-fit" disabled={pending}>
        {pending ? "Sending" : "Send Message"}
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
