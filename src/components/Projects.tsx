import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="section border-t border-cream/10">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Featured Projects</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-cream sm:text-4xl">
            A few things I&apos;ve designed and built
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            These projects show how I work across the stack, from the interface
            to the data and the API behind it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}