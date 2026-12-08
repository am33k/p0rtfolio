# Decisions

Agreed design and technical decisions, one line of reasoning each. Newest at the bottom of each section.

## Technical

- **Next.js (App Router) + TypeScript**: typed content, component reuse, and the agreed stack from the project brief.
- **Static export (`output: "export"`)**: no backend is needed; it's fast, cheap, and simple to host on Vercel.
- **`images.unoptimized: true`**: required by static export (Next's image optimizer needs a server). We'll size and compress images ourselves.
- **`trailingSlash: true`**: clean folder-style URLs that work on any static host.
- **Tailwind CSS v4**: utility-first and consistent spacing tokens; it's in the agreed stack.
- **Motion + Lucide**: installed now, used only for purposeful animation and icons.
- **Fonts self-hosted via the `geist` npm package** (not `next/font/google`): no third-party font request at runtime, and the build doesn't depend on Google Fonts. *Typeface itself is provisional until the visual direction is chosen.*
- **Content lives in `src/content/` as typed data**, separate from components, so Ameek can edit text without touching UI code.
- **Contact = mailto + copy-email button, no form**: no backend needed.

## Design

- *(Pending: visual direction, type scale, colour tokens.)*

## Content rules

- Never show "earned" for certifications that aren't earned, only "In progress" or "Planned".
- No phone number on the site. No overall GPA.
- Redact IPs, hostnames, usernames, MACs and keys from every screenshot and diagram.
- The education entry is easy to update. The planned university transfer is not mentioned on the site.
