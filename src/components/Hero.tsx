import Image from "next/image";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="home" className="section relative overflow-hidden pt-16 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-blush/10 blur-3xl"
      />
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/10 bg-ink-soft px-3 py-1.5 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-blush" />
              {site.location}
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-cream sm:text-5xl lg:text-6xl">
              {site.fullName}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.28em] text-blush">
              {site.title}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
              I build things for the web, from the interface to the{" "}
              <span className="text-blush">backend</span>.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              I&apos;m a Full-Stack Software Engineer who enjoys building web
              applications and understanding how all the pieces work together,
              from the interfaces people interact with to the systems running
              behind them.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-blush px-7 py-3 text-sm font-semibold text-ink transition-all hover:bg-rose"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-7 py-3 text-sm font-medium text-cream transition-colors hover:border-blush hover:text-blush"
              >
                <Mail className="h-4 w-4" />
                Let&apos;s Connect
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative overflow-hidden rounded-2xl border border-cream/10 bg-ink-soft">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={site.portrait}
                alt={`Portrait of ${site.fullName}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
          <div
            aria-hidden
            className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-xl bg-blush/20 blur-2xl"
          />
        </Reveal>
      </div>
    </section>
  );
}