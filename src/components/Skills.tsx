import { Monitor, Server, Wrench } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { skillCategories } from "@/data/skills";

const icons = [Monitor, Server, Wrench];

export function Skills() {
  return (
    <section id="skills" className="section border-t border-cream/10">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Technical Skills</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-cream sm:text-4xl">
            What I work with
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            The tools and technologies I use to build complete web applications.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = icons[i] ?? Monitor;
            return (
              <Reveal key={category.title} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-cream/10 bg-ink-soft p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blush/10 text-blush">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-cream">
                      {category.title}
                    </h3>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-cream/10 px-3 py-1.5 text-sm text-cream/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}