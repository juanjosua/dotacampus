#!/usr/bin/env node
// Coach reports for every player of every pro dossier, as input for Gaben training examples.
// Usage: node bin/pro-reports.mjs <dossier dir> <out.jsonl>   (then python deploy/build_examples.py)
// Only the fields Gaben's fact sheet reads are kept, so the file stays small.
import fs from 'fs';
import path from 'path';
import analyze from '../src/lib/coach/analyze.js';

const [,, dir, out] = process.argv;
if (!dir || !out) throw new Error('usage: node bin/pro-reports.mjs <dossier dir> <out.jsonl>');
const bench = JSON.parse(fs.readFileSync(new URL('../../public/replay/benchmarks.json', import.meta.url)));
const heatDir = new URL('../../public/replay/promoves/', import.meta.url);
const heatCache = new Map();
const heatFor = (npc) => {
  const hero = (npc || '').replace('npc_dota_hero_', '');
  if (!heatCache.has(hero)) {
    const file = new URL(`${hero}.json`, heatDir);
    heatCache.set(hero, fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : null);
  }
  return heatCache.get(hero);
};
const KEEP = ['player', 'duration', 'grade', 'story', 'areas', 'mistakes', 'biggest', 'items', 'teamplay', 'movement'];

const lines = [];
let failed = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f)));
  if (d.players?.length !== 10 || !d.players.every((p) => p.hero) || !d.minutes?.length || !d.deaths?.length) continue; // not a played game
  for (let slot = 0; slot < 10; slot++) {
    try {
      const r = analyze(d, bench, slot, heatFor(d.players[slot].hero));
      const report = Object.fromEntries(KEEP.map((k) => [k, r[k] ?? null]));
      lines.push(JSON.stringify({ ref: `${Number(d.matchId) || f.split('.')[0]}:${slot}`, tournament: Boolean(d.league), report }));
    } catch (e) {
      failed += 1;
      console.log(f, slot, String(e.message || e).slice(0, 120));
    }
  }
}
fs.writeFileSync(out, `${lines.join('\n')}\n`);
console.log('reports', lines.length, 'failed', failed);
