#!/usr/bin/env node
// Training rows for the death-risk model: every 3rd alive second of every hero in the pro dossiers.
// Only what the hero's own team could know (enemies seen in the last 10 seconds), so only dossiers with sight data count.
// Usage: node bin/risk-features.mjs <dossier dir> <out.csv>   (then python scripts/opendota/riskmodel.py)
import fs from 'fs';
import path from 'path';
import { RISK_FEATURES, riskContext, riskFeatures, diesSoon } from '../src/lib/coach/risk.js';

const [,, dir, out] = process.argv;
// death: id of the hero's death 5 to 15 s later, so the trainer can score how risky pros' own deaths looked
const lines = [['game', 'dies', 'death', ...RISK_FEATURES].join(',')];
let games = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f)));
  if (!d.track || !d.seen || !d.deaths.length || d.players.length !== 10) continue; // no deaths: never played
  const ctx = riskContext(d);
  games += 1;
  for (let i = 0; i < 10; i++) {
    for (let t = 0; t < d.track[i].length; t += 3) {
      const x = riskFeatures(d, ctx, i, t, true);
      if (!x) continue;
      const death = d.deaths.find((dd) => dd.p === i && dd.t - t >= 5 && dd.t - t <= 15);
      lines.push([games, diesSoon(d, i, t) ? 1 : 0, death ? `${games}_${i}_${death.t}` : '', ...x.map((v) => (Number.isNaN(v) ? '' : +v.toFixed(3)))].join(','));
    }
  }
}
fs.writeFileSync(out, lines.join('\n'));
console.log('games', games, 'rows', lines.length - 1);
