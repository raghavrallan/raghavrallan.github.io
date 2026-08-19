"use client";

import { archNodes } from "@/content/architecture";
import { capabilities, principles } from "@/content/capabilities";
import { roles } from "@/content/experience";
import { profile, signals } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { systems } from "@/content/systems";
import { useEffect, useRef, useState } from "react";

type Entry = { kind: "in" | "out"; lines: string[] };

const HELP: string[] = [
  "available commands",
  "  whoami            identity and current focus",
  "  systems           deployed systems and their health",
  "  system <id>       detail for one system (try: k8s-platform)",
  "  arch [layer]      reference architecture, e.g. arch L5",
  "  skills [group]    stack by component group",
  "  experience        service ownership history",
  "  slo               reliability targets across systems",
  "  principles        engineering principles",
  "  contact           how to reach me",
  "  clear             clear the console",
  "",
  "plain questions work too — try 'how do you handle failure?'",
];

const BOOT: Entry[] = [
  {
    kind: "out",
    lines: [
      "system console v1.0 — read-only query surface over this profile",
      "type 'help' for commands, or ask a question in plain english",
    ],
  },
];

function wrapList(items: readonly string[], bullet = "  · "): string[] {
  return items.map((item) => `${bullet}${item}`);
}

function respond(raw: string): string[] {
  const input = raw.trim().toLowerCase();
  if (!input) return [];

  const [cmd, ...rest] = input.split(/\s+/);
  const arg = rest.join(" ");

  if (cmd === "help" || cmd === "?") return HELP;

  if (cmd === "whoami") {
    return [
      `${profile.name} — ${profile.role}`,
      `location   ${profile.location} (${profile.timezone})`,
      `focus      ${profile.availability}`,
      "",
      profile.headline,
      "",
      ...signals.map((s) => `  ${s.label.padEnd(22)} ${s.value}${s.unit}`),
    ];
  }

  if (cmd === "systems" || cmd === "projects" || cmd === "ls") {
    return [
      `${systems.length} systems on record`,
      "",
      ...systems.map(
        (s) =>
          `  [${s.health.padEnd(11)}] ${s.id.padEnd(15)} ${s.name} — ${s.type}`,
      ),
      "",
      "by category",
      ...Array.from(new Set(systems.map((s) => s.category))).map(
        (c) =>
          `  ${c.padEnd(16)} ${systems
            .filter((s) => s.category === c)
            .map((s) => s.id)
            .join(", ")}`,
      ),
      "",
      "run 'system <id>' for the case study summary",
    ];
  }

  if (cmd === "system" || cmd === "cat") {
    const found = systems.find(
      (s) => s.id === arg || s.name.toLowerCase().includes(arg),
    );
    if (!found) return [`no system matching '${arg}'. run 'systems' to list.`];
    return [
      `${found.name} — ${found.type}`,
      `${found.org} · ${found.period} · status: ${found.health}`,
      ...(found.links?.repo ? [`repo   ${found.links.repo}`] : []),
      ...(found.links?.demo ? [`live   ${found.links.demo}`] : []),
      "",
      found.summary,
      "",
      "capabilities",
      ...wrapList(found.capabilities),
      "",
      "request path",
      `  ${found.flow.map((f) => f.label).join(" → ")}`,
      "",
      "outcome",
      ...wrapList(found.caseStudy.outcome),
    ];
  }

  if (cmd === "arch" || cmd === "architecture") {
    if (arg) {
      const node = archNodes.find(
        (n) =>
          n.layer.toLowerCase() === arg ||
          n.component.toLowerCase().includes(arg) ||
          n.id === arg,
      );
      if (node) {
        return [
          `${node.layer} · ${node.component}`,
          `tech: ${node.tech}`,
          "",
          `scaling      ${node.scaling}`,
          "",
          `failure      ${node.failure}`,
          "",
          `monitoring   ${node.monitoring}`,
          "",
          `security     ${node.security}`,
        ];
      }
      return [`no layer matching '${arg}'.`];
    }
    return [
      "reference architecture — top to bottom",
      "",
      ...archNodes.map((n) => `  ${n.layer}  ${n.component.padEnd(26)} ${n.tech}`),
      "",
      "run 'arch L5' for a single layer",
    ];
  }

  if (cmd === "skills" || cmd === "stack") {
    const group = skillGroups.find(
      (g) => g.id === arg || g.title.toLowerCase().includes(arg),
    );
    if (group) {
      return [
        `${group.title} (${group.kind})`,
        group.description,
        "",
        ...group.skills.map(
          (s) =>
            `  ${s.name.padEnd(22)} ${
              s.usedIn.length ? `used in: ${s.usedIn.join(", ")}` : "—"
            }`,
        ),
      ];
    }
    return [
      "stack by component group",
      "",
      ...skillGroups.map(
        (g) => `  ${g.id.padEnd(13)} ${g.skills.map((s) => s.name).join(", ")}`,
      ),
    ];
  }

  if (cmd === "experience" || cmd === "history" || cmd === "roles") {
    return [
      "service ownership history",
      "",
      ...roles.flatMap((role) => [
        `  ${role.period.padEnd(24)} ${role.org} — ${role.scope}`,
        `  ${" ".repeat(24)} ${role.service}`,
        `  ${" ".repeat(24)} ${role.signals
          .map((s) => `${s.label}: ${s.value}`)
          .join("  ")}`,
        "",
      ]),
    ];
  }

  if (cmd === "slo" || cmd === "slos" || cmd === "reliability") {
    return [
      "service level objectives across systems",
      "",
      ...systems.flatMap((s) => [
        `  ${s.name}`,
        ...s.slos.map(
          (slo) => `    ${slo.name.padEnd(26)} ${slo.target.padEnd(20)} ${slo.observed}`,
        ),
        "",
      ]),
    ];
  }

  if (cmd === "principles" || cmd === "philosophy") {
    return [
      "engineering principles",
      "",
      ...principles.map((p) => `  ${p.n}  ${p.title}`),
      "",
      ...principles.map((p) => `  ${p.n}  ${p.detail}`),
    ];
  }

  if (cmd === "contact" || cmd === "hire") {
    return [
      `email     ${profile.email}`,
      `phone     ${profile.phone}`,
      `github    ${profile.github}`,
      `linkedin  ${profile.linkedin}`,
      `resume    ${profile.resumePath}`,
      "",
      profile.availability,
    ];
  }

  // Plain-language fallback: match against capability and principle content.
  const capability = capabilities.find((c) =>
    [c.title, c.tagline, c.detail, ...c.practices]
      .join(" ")
      .toLowerCase()
      .split(/\W+/)
      .some((word) => word.length > 4 && input.includes(word)),
  );
  if (capability) {
    return [
      capability.title,
      "",
      capability.detail,
      "",
      ...wrapList(capability.practices),
    ];
  }

  const principle = principles.find((p) =>
    input.split(/\W+/).some((word) => word.length > 4 && p.title.toLowerCase().includes(word)),
  );
  if (principle) return [principle.title, "", principle.detail];

  return [
    `unrecognised query: '${raw.trim()}'`,
    "run 'help' to see what this console understands.",
  ];
}

export function SystemConsole() {
  const [entries, setEntries] = useState<Entry[]>(BOOT);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const run = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === "clear") {
      setEntries(BOOT);
      setValue("");
      return;
    }
    setEntries((prev) => [
      ...prev,
      { kind: "in", lines: [trimmed] },
      { kind: "out", lines: respond(trimmed) },
    ]);
    setHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIndex(-1);
    setValue("");
  };

  const suggestions = ["whoami", "systems", "arch L6", "skills reliability", "slo"];

  return (
    <div className="rr-panel overflow-hidden">
      <div className="rr-titlebar justify-between">
        <span className="flex items-center gap-2">
          <span className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full bg-crit/70" />
            <i className="h-2 w-2 rounded-full bg-warn/70" />
            <i className="h-2 w-2 rounded-full bg-ok/70" />
          </span>
          <span className="ml-1">system console</span>
        </span>
        <span className="font-mono text-[10px] normal-case tracking-normal text-dim">
          read-only · answers come from this page&apos;s own data
        </span>
      </div>

      <div
        ref={scrollRef}
        className="h-80 overflow-y-auto px-4 py-4 font-mono text-[12px] leading-relaxed sm:px-5"
        onClick={() => inputRef.current?.focus()}
      >
        {entries.map((entry, i) => (
          <div key={i} className={entry.kind === "in" ? "mt-3" : "mt-1"}>
            {entry.lines.map((line, j) => (
              <p
                key={j}
                className={
                  entry.kind === "in"
                    ? "text-fg"
                    : "whitespace-pre-wrap text-muted"
                }
              >
                {entry.kind === "in" ? (
                  <>
                    <span className="text-ok">$ </span>
                    {line}
                  </>
                ) : (
                  line || "\u00a0"
                )}
              </p>
            ))}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
        className="flex items-center gap-2 border-t border-line px-4 py-3 sm:px-5"
      >
        <span className="font-mono text-[13px] text-ok">$</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") {
              e.preventDefault();
              const next = Math.min(historyIndex + 1, history.length - 1);
              if (next >= 0 && history[next]) {
                setHistoryIndex(next);
                setValue(history[next]);
              }
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              const next = historyIndex - 1;
              setHistoryIndex(next);
              setValue(next >= 0 ? (history[next] ?? "") : "");
            }
          }}
          placeholder="ask about the systems, architecture or stack…"
          aria-label="System console input"
          spellCheck={false}
          autoComplete="off"
          className="flex-1 bg-transparent font-mono text-[13px] text-fg outline-none placeholder:text-dim"
        />
      </form>

      <div className="flex flex-wrap gap-1.5 border-t border-line px-4 py-3 sm:px-5">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => run(suggestion)}
            className="rounded-md border border-line bg-elevated/50 px-2 py-1 font-mono text-[11px] text-dim transition-colors hover:border-ok hover:text-ok"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
