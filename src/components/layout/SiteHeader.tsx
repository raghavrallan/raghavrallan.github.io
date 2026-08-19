"use client";

import { navigation, profile } from "@/content/profile";
import { cn, pad } from "@/lib/utils";
import { useEffect, useState } from "react";
import { StatusDot } from "../ui/primitives";

function SessionUptime() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return (
    <span className="tabular-nums">
      {pad(h)}:{pad(m)}:{pad(s)}
    </span>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<string>("overview");

  useEffect(() => {
    const ids = navigation.map((n) => n.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Status strip — the system is always reporting */}
      <div className="border-b border-line bg-ink/95 backdrop-blur">
        <div className="mx-auto flex h-8 w-full max-w-6xl items-center justify-between gap-4 px-5 font-mono text-[10.5px] tracking-wide text-dim sm:px-8">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="flex shrink-0 items-center gap-1.5 text-ok">
              <StatusDot />
              <span className="uppercase">operational</span>
            </span>
            <span className="hidden sm:inline">svc/{profile.handle}</span>
            <span className="hidden md:inline">env: production</span>
            <span className="hidden lg:inline">region: ap-south-1</span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden sm:inline">
              session <SessionUptime />
            </span>
            <span className="hidden lg:inline">{profile.timezone}</span>
            <span className="text-muted">v4.0.0</span>
          </div>
        </div>
      </div>

      {/* Primary navigation */}
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-line bg-surface/85 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#overview"
            className="group flex items-center gap-2.5"
            aria-label={`${profile.name} — home`}
          >
            <span className="grid h-7 w-7 place-items-center rounded-md border border-line-strong bg-elevated font-mono text-[11px] font-semibold text-ok">
              rr
            </span>
            <span className="font-mono text-[13px] text-fg">
              {profile.name.toLowerCase().replace(" ", "-")}
              <span className="text-dim">.sys</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={cn(
                      "relative rounded-md px-2.5 py-1.5 font-mono text-[12px] transition-colors",
                      isActive
                        ? "text-fg"
                        : "text-dim hover:text-muted",
                    )}
                  >
                    <span className="mr-1 text-[10px] text-line-strong">
                      {item.index}
                    </span>
                    {item.label}
                    {isActive ? (
                      <span className="absolute inset-x-2 -bottom-px h-px bg-ok" />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumePath}
              download
              className="hidden rounded-md border border-line-strong bg-elevated px-3 py-1.5 font-mono text-[12px] text-fg transition-colors hover:border-ok hover:text-ok sm:inline-block"
            >
              resume.pdf
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Toggle navigation"
              className="grid h-8 w-8 place-items-center rounded-md border border-line text-muted lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                {open ? (
                  <path d="M3.7 3 13 12.3l-.7.7L3 4.4z M12.3 3l.7.7L4.4 13l-.7-.7z" />
                ) : (
                  <path d="M2 4h12v1.2H2z M2 7.4h12v1.2H2z M2 10.8h12V12H2z" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {open ? (
          <div className="border-t border-line bg-surface/95 backdrop-blur-xl lg:hidden">
            <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-1 px-5 py-4 sm:px-8">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-md px-2 py-2 font-mono text-[13px] text-muted"
                  >
                    <span className="text-[10px] text-line-strong">
                      {item.index}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </header>
  );
}
