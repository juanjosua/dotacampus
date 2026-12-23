#!/usr/bin/env node
// Single-decision fact sheets (coach/moments.js) from dossiers with sight data, as input for deploy/moments.py.
// Usage: node bin/pro-moments.mjs <out.jsonl> <dossier dir>...   At most 2 moments per player, so no game dominates.
import fs from 'fs';
import path from 'path';
import moments from '../src/lib/coach/moments.js';

const [,, out, ...dirs] = process.argv;
if (!out || !dirs.length) throw new Error('usage: node bin/pro-moments.mjs <out.jsonl> <dossier dir>...');
const bench = JSON.parse(fs.readFileSync(new URL('../../public/replay/benchmarks.json', import.meta.url)));
const lines = [];
let games = 0;
for (const dir of dirs.filter((x) => fs.existsSync(x))) {
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    const d = JSON.parse(fs.readFileSync(path.join(dir, f)));
    if (!d.seen || d.players.length !== 10) continue;
    games += 1;
    for (let slot = 0; slot < 10; slot++) {
      for (const m of moments(d, bench, slot).slice(0, 2)) {
        lines.push(JSON.stringify({ ref: `${Number(d.matchId) || f.split('.')[0]}:${slot}:${m.t}`, tournament: Boolean(d.league), moment: m }));
      }
    }
  }
}
fs.writeFileSync(out, `${lines.join('\n')}\n`);
console.log('games', games, 'moments', lines.length);
