import { Menu } from "lucide-react";
import { nav, site } from "@/content/site";
import { CloseMenuOnNavigate } from "./CloseMenuOnNavigate";

export function Nav() {
  return (
    <header className="border-b border-line">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8"
      >
        <a href="#top" className="text-base font-semibold tracking-tight">
          {site.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 text-sm md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-muted transition-colors hover:text-foreground">
                {item.label}
              </a>
            </li>
          ))}
          {site.resume.available && (
            <li>
              <a
                href={site.resume.href}
                className="rounded-lg border border-line-strong px-4 py-2.5 font-medium transition-colors hover:border-muted"
              >
                Resume
              </a>
            </li>
          )}
        </ul>

        {/* Mobile menu: native <details>, no JS needed */}
        <details id="mobile-menu" className="group relative md:hidden">
          <summary
            aria-label="Open menu"
            className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg border border-line-strong [&::-webkit-details-marker]:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </summary>
          <ul className="absolute right-0 top-13 z-10 w-48 rounded-xl border border-line-strong bg-background p-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="block rounded-lg px-3 py-3 text-muted hover:bg-line hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
            {site.resume.available && (
              <li>
                <a href={site.resume.href} className="block rounded-lg px-3 py-3 font-medium hover:bg-line">
                  Resume
                </a>
              </li>
            )}
          </ul>
        </details>
        <CloseMenuOnNavigate id="mobile-menu" />
      </nav>
    </header>
  );
}
