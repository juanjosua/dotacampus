// Pull hero names/attributes from OpenDota and download portraits for heroes we have guides for.
// Run: npm run sync:heroes  (writes src/data/heroes.json and public/heroes/*.png)
import { writeFileSync, existsSync } from "node:fs";
import { readdirSync } from "node:fs";

const CDN = "https://cdn.cloudflare.steamstatic.com";

type OD = { name: string; localized_name: string; primary_attr: string; attack_type: string; roles: string[]; img: string };

async function main() {
  const res = await fetch("https://api.opendota.com/api/constants/heroes");
  if (!res.ok) throw new Error(`OpenDota ${res.status}`);
  const all = Object.values((await res.json()) as Record<string, OD>);
  const out: Record<string, { name: string; attr: string; attack: string; roles: string[] }> = {};
  for (const h of all) {
    const id = h.name.replace("npc_dota_hero_", "");
    out[id] = { name: h.localized_name, attr: h.primary_attr, attack: h.attack_type, roles: h.roles };
  }
  writeFileSync("src/data/heroes.json", JSON.stringify(out, null, 1));

  const wanted = readdirSync("src/content/heroes").map((f) => f.replace(".ts", ""));
  for (const h of all) {
    const id = h.name.replace("npc_dota_hero_", "");
    if (!wanted.includes(id) || existsSync(`public/heroes/${id}.png`)) continue;
    const img = await fetch(CDN + h.img.split("?")[0]);
    if (!img.ok) throw new Error(`portrait ${id}: ${img.status}`);
    writeFileSync(`public/heroes/${id}.png`, Buffer.from(await img.arrayBuffer()));
    console.log("portrait", id);
  }
  const missing = wanted.filter((w) => !out[w]);
  if (missing.length) throw new Error(`Unknown hero ids in content: ${missing.join(", ")}`);
  console.log(`${all.length} heroes synced`);
}
main().catch((e) => { console.error(e); process.exit(1); });
