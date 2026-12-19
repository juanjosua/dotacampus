// Write every scenario, with tokens resolved per step, to scripts/scenarios/out/scen.json for draw.py.
// Usage: npx tsx --tsconfig tsconfig.json scripts/scenarios/dump.ts
import { mkdirSync, writeFileSync } from "fs";
import { roles, heroes } from "@/lib/content";
import { pt } from "@/lib/map";
const out: unknown[] = [];
for (const g of [...roles, ...heroes])
  for (const s of g.scenarios) {
    let cur = new Map<string, any>();
    out.push({ owner: g.id, id: s.id, title: s.title, situation: s.situation,
      steps: s.steps.map((st) => { cur = new Map(cur); st.remove.forEach((r) => cur.delete(r)); st.tokens.forEach((t) => cur.set(t.id, t));
        return { title: st.title, text: st.text, focus: st.focus ? pt(st.focus) : null, tokens: [...cur.values()].map((t) => ({ ...t, at: pt(t.at) })),
          arrows: st.arrows.map((a) => ({ from: pt(a.from), to: pt(a.to), tone: a.tone })) }; }) });
  }
mkdirSync("scripts/scenarios/out", { recursive: true });
writeFileSync("scripts/scenarios/out/scen.json", JSON.stringify(out));
console.log(out.length, "scenarios");
