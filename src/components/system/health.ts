import type { Health } from "@/content/types";
import type { Signal } from "../ui/primitives";

export const healthSignal: Record<Health, Signal> = {
  operational: "ok",
  shipping: "info",
  degraded: "warn",
  archived: "dim",
};

/** Static class map — Tailwind cannot see dynamically composed class names. */
export const healthText: Record<Health, string> = {
  operational: "text-ok",
  shipping: "text-info",
  degraded: "text-warn",
  archived: "text-dim",
};

export const healthLabel: Record<Health, string> = {
  operational: "operational",
  shipping: "shipping",
  degraded: "degraded",
  archived: "archived",
};
