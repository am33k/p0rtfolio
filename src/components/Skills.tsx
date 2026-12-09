import { skills } from "@/content/skills";

const dot: Record<string, string> = {
  Proficient: "bg-accent",
  Familiar: "bg-muted",
  Learning: "border border-faint bg-transparent",
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mb-10 max-w-2xl sm:mb-14">
        <h2 id="skills-heading" className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
          Skills
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">Grouped by how well I actually know them.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((tier) => (
          <div key={tier.tier} className="rounded-2xl border border-line p-6">
            <h3 className="flex items-center gap-2.5 font-semibold">
              <span className={`size-2 rounded-full ${dot[tier.tier]}`} aria-hidden="true" />
              {tier.tier}
            </h3>
            <p className="mt-1 text-sm text-faint">{tier.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {tier.skills.map((s) => (
                <li key={s} className="rounded-md border border-line-strong px-2.5 py-1.5 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
