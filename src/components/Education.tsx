import { certifications, education } from "@/content/education";
import { StatusBadge } from "./StatusBadge";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
    >
      <h2 id="education-heading" className="mb-10 text-3xl font-semibold tracking-[-0.025em] sm:mb-14 sm:text-4xl">
        Education & certifications
      </h2>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
        <ol className="flex flex-col">
          {education.map((e) => (
            <li key={e.credential} className="border-t border-line py-6 first:border-t-0 first:pt-0">
              <div className="font-mono text-[13px] text-faint">{e.dates}</div>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{e.credential}</h3>
              <div className="text-muted">
                {e.focus} · {e.school}
              </div>
              <ul className="mt-3 flex flex-col gap-1.5 text-[15px] leading-relaxed text-muted">
                {e.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div>
          <h3 className="text-sm font-medium text-faint">Certifications</h3>
          <ul className="mt-4 flex flex-col divide-y divide-line rounded-2xl border border-line">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <div className="font-medium">{c.name}</div>
                  {c.detail && <div className="text-sm text-faint">{c.detail}</div>}
                </div>
                <StatusBadge status={c.status} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
