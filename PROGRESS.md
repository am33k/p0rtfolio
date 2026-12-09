# Progress

## v1.0 — first release (2026-12-08)
Single-page site, all sections built and checked at 390px and 1280px:
Nav (+ mobile menu) · Hero · About · Labs (Proxmox homelab + topology diagram, Roadmap) · Experience · Earlier development work · Skills (tiers) · Education & certifications · Contact (mailto + copy email) · Footer.

- Resume PDF live at `/resume/ameek-singh-resume.pdf` (2 pages). Source doc: https://claude.ai/artifact/Rdyfu6FMTmNZmXXxHcQo8t → `scripts/resume/resume.md` → `python3 scripts/resume/build.py`.
- SEO: title/description, canonical, Open Graph + Twitter card (`public/og.png`), sitemap.xml, robots.txt, SVG favicon.
- Lighthouse (local static build): mobile 95 / 100 / 100 / 100, desktop 100 across the board.
- Accessibility: skip link, visible focus, landmarks, AA contrast, 44px touch targets on key controls.
- Concepts canvas (design history): https://claude.ai/artifact/2gUpphpQ6xW66XWvnQvmWV

## Since v1.0
- Live at https://ameeksingh.vercel.app. Canonical/OG/sitemap pinned to it; URL added to the resume header (doc + PDF).
- Hero: Email / LinkedIn / GitHub links under the buttons, so recruiters can reach out from the first screen.

## Next
1. Optional later: custom domain (e.g. ameeksingh.ca) → add in Vercel, set `NEXT_PUBLIC_SITE_URL`, update resume header.
2. Add Wazuh SIEM lab to Labs once the Proxmox rebuild is running (already on the resume as "In progress").
3. Homelab screenshots (redacted) in the Labs card once the `homelab` repo has them.
4. Writeups section, hidden until 2–3 real posts exist. Ideas: Proxmox homelab build; Wazuh on Proxmox; anonymized real support fixes (symptom → diagnosis → fix).
5. Homelab project: self-host a second copy of the site on Proxmox (LXC + Nginx/Caddy) behind a Cloudflare Tunnel, no open ports, logs into Wazuh. Vercel stays the public link. Good writeup.
6. Projects section returns when there's new work (e.g. IT Helpdesk ticketing system).

## Open [CONFIRM] items
- Is github.com/am33k/homelab public? (Labs links to it.)
