import type { SystemLinks } from "@/content/types";
import { cn } from "@/lib/utils";

function GithubIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5" fill="currentColor">
      <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.34c-2.01.37-2.53-.49-2.7-.94-.09-.24-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.19c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6.5 3.5H3.5v9h9v-3M9.5 3.5h3v3M12.5 3.5 7 9" />
    </svg>
  );
}

export function RepoLinks({
  links,
  className,
}: {
  links?: SystemLinks;
  className?: string;
}) {
  if (!links?.repo && !links?.demo) return null;

  return (
    <div className={cn("flex shrink-0 items-center gap-1.5", className)}>
      {links.demo ? (
        <a
          href={links.demo}
          target="_blank"
          rel="noreferrer"
          title="Live deployment"
          aria-label="Open live deployment"
          className="grid h-7 w-7 place-items-center rounded-md border border-line text-dim transition-colors hover:border-ok hover:text-ok"
        >
          <ExternalIcon />
        </a>
      ) : null}
      {links.repo ? (
        <a
          href={links.repo}
          target="_blank"
          rel="noreferrer"
          title="Source on GitHub"
          aria-label="Open source repository on GitHub"
          className="grid h-7 w-7 place-items-center rounded-md border border-line text-dim transition-colors hover:border-ok hover:text-ok"
        >
          <GithubIcon />
        </a>
      ) : null}
    </div>
  );
}
