# Dotacampus

Dota 2 learning site: role playbooks, hero overlays and animated map scenarios. Live at https://dotacampus.web.id.

Next.js (App Router, static export) + TypeScript + Tailwind + Motion + Zod.

- `npm run dev` — local dev server
- `npm run check:patches` — list guides that need review for `CURRENT_PATCH` (`src/config/patch.ts`)
- `npm run sync:heroes` — refresh hero names from OpenDota and download portraits for heroes with guides
- `bash deploy/deploy.sh` — build and ship `out/` to the VPS (systemd `dotacampus`, 127.0.0.1:8003, Cloudflare tunnel)

Content lives in `src/content/roles/*.ts` and `src/content/heroes/*.ts`; it is validated with the Zod schemas in
`src/schemas/guide.schema.ts` at build time. Board positions use named places from `src/lib/map.ts` (we are always Radiant).
A new hero needs a file in `src/content/heroes/`, an import in `src/lib/content.ts`, and `npm run sync:heroes`.
