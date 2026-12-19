# Dotacampus

Dota 2 learning site: role playbooks, hero overlays and animated map scenarios. Live at https://dotacampus.web.id.

Next.js (App Router, static export) + TypeScript + Tailwind + Motion + Zod.

- `npm run dev` — local dev server
- `npm run check:patches` — list guides that need review for `CURRENT_PATCH` (`src/config/patch.ts`)
- `npm run sync:heroes` — refresh hero names from OpenDota and download portraits for heroes with guides
- `npm run build:site` — build the static site into `site/` (committed, so the VPS needs no Node)
- `bash deploy/deploy.sh` — after committing: push to GitHub and run `deploy/setup.sh` on the VPS (git pull + restart systemd `dotacampus` on 127.0.0.1:8003, behind the Cloudflare tunnel)

Content lives in `src/content/roles/*.ts` and `src/content/heroes/*.ts`; it is validated with the Zod schemas in
`src/schemas/guide.schema.ts` at build time. Board positions use named places from `src/lib/map.ts` (we are always Radiant).
Indonesian lives under `/id`. Interface text is in `src/i18n/ui.ts`; guide text is translated in `src/i18n/id.json`, keyed by a hash of the English string
(`npm run i18n` writes `src/i18n/en.json` with the English source and lists anything untranslated; `build:site` fails on missing text).
A new hero needs a file in `src/content/heroes/`, then `python scripts/hero-index.py` and `npm run sync:heroes`. CLAUDE.md describes the full guide workflow (spec, scenario check, translation).
