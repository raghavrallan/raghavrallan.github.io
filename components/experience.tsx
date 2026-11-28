import { roles } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Experience() {
  return (
    <section id="experience" className="border-b border-line py-16 md:py-24">
      <Shell>
        <SectionHeading
          index="// Track record"
          title="Production Experience"
          body="Chronological history of real-world engagements, impact metrics, and platform responsibilities."
        />
        <ol className="mt-12 border-l border-line">
          {roles.map((role) => (
            <li key={`${role.company}-${role.period}`} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-accent" aria-hidden="true" />
              <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-accent-deep">
                {role.period}
              </p>
              <h3 className="mt-2 font-display text-headline-sm text-ink">{role.title}</h3>
              <p className="mt-1 text-ink-soft">{role.company}</p>
              {role.points.length > 0 ? (
                <ul className="mt-4 space-y-2 text-ink-soft">
                  {role.points.map((point) => (
                    <li key={point} className="pl-4 before:mr-2 before:text-accent before:content-['–']">
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
              {role.tools.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.tools.map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </Shell>
    </section>
  );
}
