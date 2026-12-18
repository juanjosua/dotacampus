// npm run check:patches — list guides that still need review for CURRENT_PATCH.
// Order = priority: role playbooks first, then heroes, then their scenarios.
import { CURRENT_PATCH } from "../src/config/patch";
import { roles, heroes, statusOf, heroInfo } from "../src/lib/content";

const rows: string[] = [];
const check = (label: string, meta: { patch: string; evergreen: boolean }) => {
  if (statusOf(meta as never) === "outdated") rows.push(`  [ ] ${label}  (written for ${meta.patch})`);
};
for (const r of roles) {
  check(`Role: Pos ${r.pos} ${r.name}`, r.meta);
  r.scenarios.forEach((s) => check(`  scenario: ${s.title}`, s.meta));
}
for (const h of heroes) {
  check(`Hero: ${heroInfo(h.id).name}`, h.meta);
  h.scenarios.forEach((s) => check(`  scenario: ${s.title}`, s.meta));
}
console.log(`Current patch: ${CURRENT_PATCH}`);
console.log(rows.length ? `${rows.length} guide(s) need review:\n${rows.join("\n")}` : "All guides are up to date.");
