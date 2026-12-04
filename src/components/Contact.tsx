import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

const socialIcons: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
};

export function Contact() {
  return (
    <section id="contact" className="section border-t border-cream/10">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-cream/10 bg-ink-soft px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blush/10 blur-3xl"
            />
            <p className="eyebrow">Contact</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-cream sm:text-4xl">
              Have something in mind? I&apos;d love to hear about it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
              The best way to reach me is by email. You can also find me on the
              platforms below.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-blush px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-rose"
              >
                <Mail className="h-4 w-4" />
                Send an Email
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <ul className="mt-8 flex items-center justify-center gap-3">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.label] ?? Github;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-5 py-2.5 text-sm text-cream transition-colors hover:border-blush hover:text-blush"
                    >
                      <Icon className="h-4 w-4" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}