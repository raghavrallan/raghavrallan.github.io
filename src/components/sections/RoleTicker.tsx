"use client";

import { profile } from "@/content/profile";
import { useCycle } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function RoleTicker() {
  const active = useCycle(profile.roleParts.length, 2600);

  return (
    <span className="relative inline-grid align-bottom">
      {profile.roleParts.map((part, i) => (
        <span
          key={part}
          aria-hidden={i !== active}
          className={cn(
            "col-start-1 row-start-1 whitespace-nowrap transition-all duration-500",
            i === active
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0",
          )}
        >
          {part}
        </span>
      ))}
    </span>
  );
}
