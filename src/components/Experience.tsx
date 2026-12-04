import { Briefcase, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section border-t border-cream/10">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Experience &amp; Education</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-cream sm:text-4xl">
            The path so far
          </h2>
        </Reveal>

        <ol className="mt-12 max-w-3xl space-y-8 border-l border-cream/10 pl-6 sm:pl-8">
          {experience.map((item, i) => {
            const Icon = item.kind === "education" ? GraduationCap : Briefcase;
            return (
              <li key={item.title} className="relative">
                <Reveal delay={i * 0.08}>
                  <span className="absolute -left-[2.15rem] top-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream/10 bg-ink text-blush sm:-left-[2.65rem]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="rounded-2xl border border-cream/10 bg-ink-soft p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-cream">
                        {item.title}
                      </h3>
                      {item.period && (
                        <span className="text-xs uppercase tracking-widest text-blush">
                          {item.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-rose">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}