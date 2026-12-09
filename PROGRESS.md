# Progress

## Done
- **Session 1:** public resume live. Source doc: https://claude.ai/artifact/Rdyfu6FMTmNZmXXxHcQo8t → text in `scripts/resume/resume.md` → `python3 scripts/resume/build.py` → `public/resume/ameek-singh-resume.pdf` (2 pages). Resume buttons on.
- **Session 1:** visual direction chosen (Concept A + B's diagram in Labs; concepts canvas: https://claude.ai/artifact/2gUpphpQ6xW66XWvnQvmWV). Built Nav (desktop links + mobile menu) and Hero from `src/content/site.ts`. Checked at 390px and 1280px, no console errors, no horizontal overflow.
- **Session 1 (2026-12-08):** scaffolded Next.js 16 + TypeScript + Tailwind v4, static export configured, Motion + Lucide installed, self-hosted fonts. `npm run build` and `npm run lint` pass.

## In progress
- "Earlier development work" list added after Experience (`src/content/projects.ts`). Projects removed from nav until there's new work.
- Experience section built (timeline; Best Buy's three roles grouped; Tim Hortons as one "Earlier" line). Content in `src/content/experience.ts`, matching the resume wording.
- Labs section built: Proxmox homelab card + topology diagram + Roadmap (AD attack lab, network hardening). Content in `src/content/labs.ts`.
- Nothing mid-flight. Repo: github.com/am33k/p0rtfolio (pushing directly to `main`).

## Next
- Writeup idea: anonymized real support fixes (symptom → diagnosis → fix) from FixiumX / Geek Squad, inspired by chiefgyk3d.com's troubleshooting posts.
- Next section: Skills (honest tiers), then Education & Certifications, Contact, then the About section.
- Writeups section planned (see DECISIONS). Hidden until 2–3 real posts exist. Wazuh content on hold until the rebuild on Proxmox is done.
1. Define typed content models in `src/content/` (experience, labs, projects, skills, education).
2. Labs: add homelab screenshots (redacted) once the repo has them; add Wazuh after the Proxmox rebuild.

## Resolved from master resume (2026-12-08)
- Best Buy titles: Senior Advisor, Computing Department (Feb–Oct 2025); Geek Squad In-Store Technician (Sept 2024–Feb 2025); Computing Sales Associate (Feb 2023–Sept 2024).
- Certs: CCNA (Cisco Networking Academy coursework), In progress · Security+, In progress · Network+, Planned.
- FixiumX start date: Mar 2026 (fill the master resume's placeholder too).
- Projects confirmed on resume: TaskFlow, Weather Data REST API (group), Automated Business Analytics Dashboard (new), NASA Space Apps 2024, client websites, Virtualization & Sysadmin labs (school).

## Open [CONFIRM] items
- Which repos are public (Labs links github.com/am33k/homelab; brief says public, verify)
- Contact email (Gmail or custom domain)
