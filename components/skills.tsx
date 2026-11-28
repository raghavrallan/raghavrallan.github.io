import { skillGroups } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Skills() {
  return (
    <section id="skills" className="border-b border-line py-16 md:py-24">
      <Shell>
        <SectionHeading
          index="// Technical stack"
          title="Technical Competencies"
          body="Categorized by real-world production engagements and architectural disciplines."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="bento p-5">
              <h3 className="font-display text-headline-sm text-ink">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Shell>
    </section>
  );
}
