// npm run i18n — write src/i18n/en.json (hash -> English, the source to translate from)
// and fail if any guide text has no Indonesian translation in src/i18n/id.json.
import { writeFileSync } from "node:fs";
import { roles, heroes } from "../src/lib/content";
import { texts, key } from "../src/i18n";
import id from "../src/i18n/id.json";

const all = [...texts([roles, heroes])];
const en = Object.fromEntries(all.map((s) => [key(s), s]));
if (Object.keys(en).length !== all.length) throw new Error("hash collision in i18n keys");
writeFileSync("src/i18n/en.json", JSON.stringify(en, null, 1) + "\n");

const have = id as Record<string, string>;
const missing = Object.keys(en).filter((k) => !have[k]);
const stale = Object.keys(have).filter((k) => !en[k]);
if (stale.length) console.log(`${stale.length} unused Indonesian entries (English text changed?): ${stale.join(", ")}`);
if (missing.length) {
  console.error(`${missing.length} of ${all.length} guide strings have no Indonesian translation:`);
  missing.slice(0, 20).forEach((k) => console.error(`  ${k}: ${en[k]}`));
  process.exit(1);
}
console.log(`All ${all.length} guide strings translated.`);
