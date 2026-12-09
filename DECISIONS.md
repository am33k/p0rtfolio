# Decisions

Agreed design and technical decisions, one line of reasoning each. Newest at the bottom of each section.

## Technical

- **Next.js (App Router) + TypeScript**: typed content, component reuse, and the agreed stack from the project brief.
- **Static export (`output: "export"`)**: no backend is needed; it's fast, cheap, and simple to host on Vercel.
- **`images.unoptimized: true`**: required by static export (Next's image optimizer needs a server). We'll size and compress images ourselves.
- **`trailingSlash: true`**: clean folder-style URLs that work on any static host.
- **Tailwind CSS v4**: utility-first and consistent spacing tokens; it's in the agreed stack.
- **Motion + Lucide**: installed now, used only for purposeful animation and icons.
- **Fonts self-hosted via `@fontsource-variable` (Inter + JetBrains Mono)**: no third-party font request at runtime; the build doesn't depend on Google Fonts.
- **Content lives in `src/content/` as typed data**, separate from components, so Ameek can edit text without touching UI code.
- **Contact = mailto + copy-email button, no form**: no backend needed. Email: singhameek3@gmail.com (same as the resume).
- **SEO URL pinned to `https://ameeksingh.vercel.app`** (override with `NEXT_PUBLIC_SITE_URL` for a custom domain): Vercel's automatic production URL pointed at the original long `p0rtfolio-coral` address.
- **Social image is a static `public/og.png` rendered from HTML** (not Next's generated route): static export writes the generated one without a file extension, which some hosts serve with the wrong content type.
- **Contact links (Email, LinkedIn, GitHub) in the hero, full Contact section stays at the bottom**: many recruiters only skim the first screen; the bottom section is the expected closing call to action.
- **Production hosting on Vercel, not the homelab**: uptime and no exposed home network; self-hosting is a separate lab project.
- **Mobile menu closes on tap via a tiny client script**; it still opens and works without JavaScript.

## Design

- **Direction: Concept A "Quiet console"** (chosen from three concepts, 2026-12-08): the clearest positioning, it reads well on phones, and it carries cleanly into every section.
- **Concept B's homelab topology diagram becomes the centrepiece of the Labs section**: it's the strongest proof of hands-on infra, but in the hero it competed with the headline and fell below the fold on mobile.
- **Tokens** (in `globals.css`): bg `#0b0c0f`, text `#e7e9ee`, muted `#9aa0ab`, faint `#7d8490`, lines `#1d2027` / `#2a2e37`, one accent teal `#4fd1b8` (ink `#06231f`). One accent only: restraint reads as premium.
- **Type:** Inter for UI and headings (tight tracking on display sizes), JetBrains Mono only for facts/metadata.
- **Faint grey raised from `#6b7280` to `#7d8490`**: the darker grey failed AA contrast on 13px labels.
- **Dark-only for now**: a light theme can come later if we want it; no theme toggle.
- **Mobile nav uses native `<details>`**: works without JavaScript and is keyboard accessible.
- **Topology diagram is HTML, not an image or SVG**: it reflows to a single column on phones and stays accessible text.
- **Status badges** (Active / Complete / In progress / Planned / Archived) come from typed content; roadmap items always show Planned.
- **GitHub icon is an inline SVG**: Lucide removed brand icons.
- **Resume buttons are hidden until the PDF exists** (`site.resume.available`): no broken links.
- **Public resume PDF is typeset by `scripts/resume/build.py`**, not the doc's own PDF export: the doc export ran to 4 pages of document-style type, so the script gives a compact 2-page resume layout matching the master's style.
- **Public resume includes Wazuh as "In progress"** even while the site hides it: Phase 1 was real; add it to Labs once the Proxmox rebuild runs.

## Content rules

- **Experience wording mirrors the public resume** (`scripts/resume/resume.md`): recruiters compare the two.
- **Multi-role employers are one entry with a role timeline** (Best Buy): shows progression Sales → Geek Squad → Senior Advisor at a glance.

- **Writeups section** (technical lab writeups as MDX, not a general blog): recruiters and SOC leads value documented hands-on work more than opinion posts.
- **Writeups stay hidden until 2–3 real posts exist**: an empty or one-post blog looks worse than no blog.
- **Section order (v1):** Hero → About → Labs → Experience → Earlier development work → Skills → Education & Certs → Contact. Projects and Writeups slot in after Labs when they have content.
- **Wazuh SIEM on hold** (site + writeups) until it's rebuilt on Proxmox; it moves off VMware Workstation.

- Never show "earned" for certifications that aren't earned, only "In progress" or "Planned".
- **TryHackMe / Hack The Box omitted** from the site and the public resume until specific completed rooms or paths can be shown.
- **CyberGuard AI, E-Commerce Dashboard and Auto Theft RF not shown**: real but older dev work; the site focuses on current IT, networking and security work.
- **Older dev projects (TaskFlow, Weather API, Analytics Dashboard, NASA Space Apps) shown as a compact "Earlier development work" list**, one line each, no case studies: they prove the software foundation without stealing focus from labs.
- **Homelab diagram shows Kali, Ubuntu Server and Windows 11 VMs; Wazuh stays off** until the Proxmox rebuild is running.
- **Client websites (Leesha Luxe, RG Designerz) not shown**: private works in progress.
- **No Projects section or nav link for now**: only older dev work exists, shown as a compact list after Experience. Projects returns when new work (e.g. Helpdesk system) exists.
- No phone number on the site. No overall GPA.
- Redact IPs, hostnames, usernames, MACs and keys from every screenshot and diagram.
- The education entry is easy to update. The planned university transfer is not mentioned on the site.
