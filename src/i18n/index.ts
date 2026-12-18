// English is the source language. Guide content is translated through id.json, keyed by a hash of the
// English string, so map positions and ids are never duplicated. Run `npm run i18n` to list missing text.
import { POI } from "@/lib/map";
import idDict from "./id.json";
import { UI } from "./ui";

export const LANGS = ["en", "id"] as const;
export type Lang = (typeof LANGS)[number];

const ID = idDict as Record<string, string>;

/** FNV-1a, 8 hex chars: short stable key for an English string. */
export function key(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, "0");
}

const SKIP = new Set(["id", "role", "hero", "kind", "label", "tone", "patch", "lastUpdated", "remove"]);
const PLACE = new Set(["at", "focus", "from", "to"]);

/** Is this string guide text (vs an id, a map place or a date)? */
export const isText = (k: string, v: string) => !SKIP.has(k) && /[a-z]/i.test(v) && !(PLACE.has(k) && v in POI);

/** Deep-translate guide text in a content object. Untranslated text falls back to English. */
export function loc<T>(lang: Lang, x: T, k = ""): T {
  if (lang === "en") return x;
  if (typeof x === "string") return (isText(k, x) ? (ID[key(x)] ?? x) : x) as T;
  if (Array.isArray(x)) return x.map((v) => loc(lang, v, k)) as T;
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([kk, v]) => [kk, loc(lang, v, kk)])) as T;
  return x;
}

/** Collect every guide text string (used by scripts/i18n.ts). */
export function texts(x: unknown, k = "", out = new Set<string>()): Set<string> {
  if (typeof x === "string") isText(k, x) && out.add(x);
  else if (Array.isArray(x)) x.forEach((v) => texts(v, k, out));
  else if (x && typeof x === "object") Object.entries(x).forEach(([kk, v]) => texts(v, kk, out));
  return out;
}

export const ui = (lang: Lang) => UI[lang];
export type UIStrings = (typeof UI)["en"];

export { fill } from "./fill";

/** Same page in a language: English lives at /, Indonesian under /id. */
export const href = (lang: Lang, path: string) => (lang === "id" ? `/id${path}` : path);
