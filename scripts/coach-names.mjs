// Writes deploy/names.json: display names of items and heroes for Gaben's fact sheet and checks.
// Run after updating dotaconstants: node scripts/coach-names.mjs
import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(new URL(`../replay/node_modules/dotaconstants/build/${f}.json`, import.meta.url)));
const items = Object.fromEntries(Object.entries(read("items")).filter(([k, v]) => v.dname && !k.startsWith("recipe")).map(([k, v]) => [k, v.dname]));
const heroes = Object.fromEntries(Object.values(read("heroes")).map((h) => [h.name.replace("npc_dota_hero_", ""), h.localized_name]));
fs.writeFileSync(new URL("../deploy/names.json", import.meta.url), `${JSON.stringify({ items, heroes }, null, 1)}\n`);
console.log(Object.keys(items).length, "items,", Object.keys(heroes).length, "heroes");
