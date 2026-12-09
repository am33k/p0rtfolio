import { earlierExperience, experience } from "@/content/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mb-10 max-w-2xl sm:mb-14">
        <h2 id="experience-heading" className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
          Experience
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Real users, real hardware: support work from the bench, the store floor and my own clients.
        </p>
      </div>

      <ol className="flex flex-col">
        {experience.map((job) => (
          <li
            key={job.company}
            className="grid gap-4 border-t border-line py-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10"
          >
            <div>
              <div className="font-mono text-[13px] text-faint">{job.dates}</div>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{job.company}</h3>
              <div className="text-sm text-muted">{job.location}</div>
            </div>

            <div className="flex flex-col gap-6">
              {job.roles.map((role, i) => (
                <div key={role.title} className={job.roles.length > 1 ? "relative pl-5" : ""}>
                  {job.roles.length > 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-2 left-0 size-2 rounded-full ${i === 0 ? "bg-accent" : "border border-line-strong bg-background"}`}
                    />
                  )}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-medium">{role.title}</h4>
                    {job.roles.length > 1 && (
                      <span className="font-mono text-xs text-faint">{role.dates}</span>
                    )}
                  </div>
                  <ul className="mt-3 flex flex-col gap-2 text-[15px] leading-relaxed text-muted">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-2.5 size-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <p className="border-t border-line pt-6 text-sm text-faint">
        Earlier: {earlierExperience.title}, {earlierExperience.company} ({earlierExperience.dates}).{" "}
        {earlierExperience.summary}
      </p>
    </section>
  );
}
