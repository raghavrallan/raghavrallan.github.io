"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { navigation, profile } from "@/lib/content";
import { Shell } from "@/components/shell";

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function readTheme() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, () => "light");

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function chooseTheme(next: "light" | "dark") {
    applyTheme(next);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <Shell className="flex h-16 items-center gap-4">
        <a href="#hero" className="font-display text-lg font-semibold tracking-tight text-ink">
          {profile.name}
        </a>
        <nav aria-label="Primary" className="ml-6 hidden items-center gap-5 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-soft hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div role="group" aria-label="Color mode" className="hidden rounded border border-line p-0.5 sm:flex">
            <button
              type="button"
              aria-pressed={theme === "light"}
              onClick={() => chooseTheme("light")}
              className={`rounded px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] ${
                theme === "light" ? "bg-button text-button-text" : "text-ink-soft"
              }`}
            >
              Light
            </button>
            <button
              type="button"
              aria-pressed={theme === "dark"}
              onClick={() => chooseTheme("dark")}
              className={`rounded px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] ${
                theme === "dark" ? "bg-button text-button-text" : "text-ink-soft"
              }`}
            >
              Obsidian
            </button>
          </div>
          <a href="#contact" className="btn btn-primary hidden sm:inline-flex">
            Let&apos;s Talk
          </a>
          <button
            type="button"
            className="btn btn-secondary px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </Shell>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-canvas lg:hidden">
          <Shell className="flex flex-col gap-1 py-3">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded px-2 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink hover:bg-subtle"
              >
                {item.label}
              </a>
            ))}
            <div role="group" aria-label="Color mode" className="mt-2 flex gap-2 sm:hidden">
              <button type="button" className="btn btn-secondary" onClick={() => chooseTheme("light")}>
                Light
              </button>
              <button type="button" className="btn btn-accent" onClick={() => chooseTheme("dark")}>
                Obsidian
              </button>
            </div>
          </Shell>
        </nav>
      ) : null}
    </header>
  );
}
