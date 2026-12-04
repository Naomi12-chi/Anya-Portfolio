import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cream/10">
      <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight text-cream"
          >
            {site.brand.split(".")[0]}
            <span className="text-blush">.</span>
          </a>
          <p className="mt-1 text-sm text-muted">{site.fullName}</p>
        </div>

        <div className="flex items-center gap-5">
          <ul className="flex items-center gap-5">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-blush"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream transition-colors hover:border-blush hover:text-blush"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="shell border-t border-cream/10 py-6">
        <p className="text-xs text-cream/40">
          &copy; {year} {site.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}