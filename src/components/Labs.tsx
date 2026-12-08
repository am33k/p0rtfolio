import { GitHubIcon } from "./icons";
import { labs, roadmap } from "@/content/labs";
import { StatusBadge } from "./StatusBadge";
import { TopologyDiagram } from "./TopologyDiagram";

export function Labs() {
  return (
    <section id="labs" aria-labelledby="labs-heading" className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mb-10 max-w-2xl sm:mb-14">
        <h2 id="labs-heading" className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
          Labs
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Infrastructure I build, run and break on purpose, and document as I go.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {labs.map((lab) => (
          <article
            key={lab.slug}
            aria-labelledby={`${lab.slug}-title`}
            className="grid gap-8 rounded-2xl border border-line bg-background/60 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10"
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <h3 id={`${lab.slug}-title`} className="text-2xl font-semibold tracking-tight">
                  {lab.title}
                </h3>
                <StatusBadge status={lab.status} />
              </div>
              <p className="leading-relaxed text-muted">{lab.summary}</p>
              <ul className="flex flex-col gap-2.5 text-[15px] leading-relaxed">
                {lab.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <ul aria-label="Stack" className="flex flex-wrap gap-2">
                {lab.stack.map((s) => (
                  <li key={s} className="rounded-md border border-line px-2 py-1 font-mono text-xs text-muted">
                    {s}
                  </li>
                ))}
              </ul>
              {lab.repo && (
                <div className="mt-auto pt-1 text-sm">
                  {"private" in lab.repo ? (
                    <span className="text-faint">Repo private, available on request</span>
                  ) : (
                    <a
                      href={lab.repo.href}
                      className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
                    >
                      <GitHubIcon />
                      {lab.repo.label}
                    </a>
                  )}
                </div>
              )}
            </div>
            {lab.topology && <TopologyDiagram topology={lab.topology} />}
          </article>
        ))}
      </div>

      {roadmap.length > 0 && (
        <div className="mt-14">
          <h3 className="text-sm font-medium text-faint">Roadmap</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {roadmap.map((item) => (
              <li key={item.title} className="rounded-xl border border-dashed border-line-strong p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-medium">{item.title}</span>
                  <StatusBadge status="Planned" />
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
