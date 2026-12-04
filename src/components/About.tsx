import { Reveal } from "@/components/Reveal";

const paragraphs = [
  "I'm Omoba Naomi Chinemerem, a Full-Stack Software Engineer who enjoys building web applications and understanding what happens behind the scenes.",
  "My work spans both frontend and backend development, from creating interfaces people can interact with to building APIs, managing data and connecting the different parts of an application.",
  "I enjoy working through the process of turning an idea into a working product. Sometimes that means figuring out why something isn't working, rethinking how a feature should function or finding a simpler way to implement something.",
  "My background in Theatre Arts also gives me a different perspective on creativity, communication and collaboration. It's a part of my journey, but technology is where I'm building my professional career.",
];

export function About() {
  return (
    <section id="about" className="section border-t border-cream/10">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-cream sm:text-4xl">
            A little about how I work
          </h2>
        </Reveal>

        <div className="space-y-5">
          {paragraphs.map((text, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}