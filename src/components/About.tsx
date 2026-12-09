import { about } from "@/content/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
        <h2 id="about-heading" className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
          About
        </h2>
        <div className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
