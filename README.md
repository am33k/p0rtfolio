# Ameek Singh — portfolio

Personal portfolio: IT support today, building toward security. Live at **https://ameeksingh.vercel.app**.

**Stack:** Next.js (App Router, static export) · TypeScript · Tailwind CSS v4 · deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Where things live

- `src/content/` — all site text (labs, experience, skills, education). Edit here, not in components.
- `src/components/` — sections and UI.
- `public/resume/` — public resume PDF, built by `scripts/resume/build.py` from `scripts/resume/resume.md`.
- `public/og.png` — social preview, built by `scripts/og/build.py`.
- `PROGRESS.md` / `DECISIONS.md` — project log and the reasoning behind design choices.

Set `NEXT_PUBLIC_SITE_URL` when moving to a custom domain (default: https://ameeksingh.vercel.app).
