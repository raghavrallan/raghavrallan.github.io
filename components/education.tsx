import { education } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Education() {
  return (
    <section id="education" className="border-b border-line py-16 md:py-24">
      <Shell>
        <SectionHeading
          index="// Foundation"
          title="Education & Credentials"
          body="Formal computer science background paired with battle-hardened real-world delivery."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="bento p-6">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">Degree</p>
            <h3 className="mt-3 font-display text-headline-sm text-ink">{education.degree}</h3>
            <p className="mt-2 text-ink-soft">{education.school}</p>
            <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">
              {education.graduation}
            </p>
          </article>
          <article className="bento p-6">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">
              Practical validation
            </p>
            <h3 className="mt-3 font-display text-headline-sm text-ink">{education.validationTitle}</h3>
            <p className="mt-2 text-ink-soft">{education.validationBody}</p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent-deep">
              <span className="pulse size-1.5 rounded-full bg-accent" />
              {education.validationStatus}
            </p>
          </article>
        </div>
      </Shell>
    </section>
  );
}
