import { Mail } from "lucide-react";
import { hero, site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <div className="flex flex-col gap-7 py-20 sm:gap-8 sm:py-28 lg:py-36">
        <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-accent/25 bg-accent/5 px-3 py-2 text-xs text-accent sm:px-3.5 sm:text-[13px]">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          {hero.status}
        </p>

        <h1
          id="hero-heading"
          className="max-w-4xl text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-7xl"
        >
          {hero.headline}
          <br />
          <span className="text-faint">{hero.headlineMuted}</span>
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-[19px]">{hero.intro}</p>

        <div className="flex flex-col gap-5">
        <div className="flex flex-wrap gap-3">
          <a
            href={hero.primaryCta.href}
            className="rounded-lg bg-accent px-5.5 py-3.5 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            {hero.primaryCta.label}
          </a>
          {site.resume.available && (
            <a
              href={site.resume.href}
              className="rounded-lg border border-line-strong px-5.5 py-3.5 text-[15px] font-medium transition-colors hover:border-muted"
            >
              Download resume
            </a>
          )}
        </div>

        <ul aria-label="Contact links" className="-ml-2 flex flex-wrap items-center text-sm text-muted">
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 transition-colors hover:text-foreground">
              <Mail className="size-4" aria-hidden="true" />
              Email
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 transition-colors hover:text-foreground">
              <LinkedInIcon />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.links.github} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 transition-colors hover:text-foreground">
              <GitHubIcon />
              GitHub
            </a>
          </li>
        </ul>
        </div>
      </div>

      <dl className="grid gap-5 border-t border-line py-7 font-mono text-[13px] sm:grid-cols-3 sm:gap-6">
        {hero.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="mb-1.5 text-faint">{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
