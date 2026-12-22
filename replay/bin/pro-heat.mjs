#!/usr/bin/env node
// Builds pro movement heat maps from collected pro dossiers (bin/collect-pro.mjs):
// for every hero and phase (0-10, 10-20, 20-30, 30+ min), the share of alive seconds spent in each
// cell of a 32x32 grid, seen from Radiant's side (Dire games are turned 180 degrees).
// Usage: node bin/pro-heat.mjs <dossier dir> <out dir = ../public/replay/promoves>
import fs from 'fs';
import path from 'path';

import { GRID, PHASES, cellOf, radiantSide } from '../src/lib/coach/heat.js';

const [,, inDir, outDir = path.join('..', 'public', 'replay', 'promoves')] = process.argv;
fs.mkdirSync(outDir, { recursive: true });

const heroes = {}; // npc -> { games, cells: [phase][cell] }
for (const f of fs.readdirSync(inDir).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(inDir, f)));
  if (!d.deaths.length) continue; // a lobby that was never played
  d.players.forEach((p, i) => {
    const npc = (p.hero || '').replace('npc_dota_hero_', '');
    if (!npc) return;
    const h = heroes[npc] || (heroes[npc] = { games: 0, cells: PHASES.map(() => new Array(GRID * GRID).fill(0)) });
    h.games += 1;
    d.track[i].forEach((pos, t) => {
      if (!pos) return;
      const phase = PHASES.findIndex(([a, b]) => t >= a * 60 && t < b * 60);
      h.cells[phase][cellOf(radiantSide(pos, p.team))] += 1;
    });
  });
}

let written = 0;
for (const [npc, h] of Object.entries(heroes)) {
  // Store per mille of the phase's seconds, so a cell value means "pros spend x/1000 of this phase here"
  const phases = h.cells.map((cells) => {
    const total = cells.reduce((a, b) => a + b, 0) || 1;
    return cells.map((c) => Math.round((c / total) * 1000));
  });
  fs.writeFileSync(path.join(outDir, `${npc}.json`), JSON.stringify({ games: h.games, phases }));
  written += 1;
}
console.log('heroes', written, 'from', fs.readdirSync(inDir).length, 'dossiers');
