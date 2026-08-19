import { profile } from "@/content/profile";
import { StatusDot } from "../ui/primitives";

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-md border border-line-strong bg-elevated font-mono text-[11px] font-semibold text-ok">
              rr
            </span>
            <div>
              <p className="text-[13.5px] text-fg">{profile.name}</p>
              <p className="font-mono text-[11px] text-dim">{profile.role}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-dim">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ok"
            >
              github
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ok"
            >
              linkedin
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-ok"
            >
              email
            </a>
            <a
              href={profile.resumePath}
              download
              className="transition-colors hover:text-ok"
            >
              resume
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[10.5px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <StatusDot />
            all systems operational · built with next.js, typescript and tailwind
          </p>
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.education.degree},{" "}
            {profile.education.institution} ({profile.education.year})
          </p>
        </div>
      </div>
    </footer>
  );
}
