import { Mail } from "lucide-react";
import { contact, site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <div className="rounded-2xl border border-line bg-background/60 p-6 sm:p-12">
        <h2 id="contact-heading" className="text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
          Let&apos;s talk.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{contact.lead}</p>

        <p className="mt-8 font-mono text-[15px] break-all sm:text-lg">{site.email}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-3 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email me
          </a>
          <CopyEmail email={site.email} />
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-sm">
          <li>
            <a href={site.links.linkedin} className="inline-flex items-center gap-2 text-muted hover:text-foreground">
              <LinkedInIcon />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.links.github} className="inline-flex items-center gap-2 text-muted hover:text-foreground">
              <GitHubIcon />
              GitHub
            </a>
          </li>
          {site.resume.available && (
            <li>
              <a href={site.resume.href} className="text-muted hover:text-foreground">
                Resume (PDF)
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
