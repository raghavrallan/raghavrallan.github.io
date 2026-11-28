import { projects } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Projects() {
  return (
    <section id="projects" className="border-b border-line py-16 md:py-24">
      <Shell>
        <SectionHeading
          index="// Portfolio artifacts"
          title="Selected Work"
          body="Engineering ideas into resilient, production-grade cloud systems."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Shell>
    </section>
  );
}
