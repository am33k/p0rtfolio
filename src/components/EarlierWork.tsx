import { earlierProjects } from "@/content/projects";

export function EarlierWork() {
  return (
    <section
      id="earlier-work"
      aria-labelledby="earlier-work-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-28"
    >
      <div className="mb-6 max-w-2xl">
        <h2 id="earlier-work-heading" className="text-xl font-semibold tracking-tight">
          Earlier development work
        </h2>
        <p className="mt-2 text-muted">Software projects that show the engineering foundation I build on.</p>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {earlierProjects.map((p) => (
          <li
            key={p.name}
            className="grid gap-1 py-4 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_minmax(0,19rem)] md:gap-6"
          >
            <div className="font-medium">
              {p.name}
              {p.note && <span className="block text-sm font-normal text-faint">{p.note}</span>}
            </div>
            <div className="text-[15px] text-muted">{p.summary}</div>
            <div className="font-mono text-xs text-faint md:text-right md:leading-6">{p.stack}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
