#!/usr/bin/env node
// Builds pro movement heat maps from collected dossiers (tournament games and top players' ranked games):
// for every hero and phase (0-10, 10-20, 20-30, 30+ min), the share of alive seconds spent in each
// cell of a 32x32 grid, seen from Radiant's side (Dire games are turned 180 degrees).
// Usage: node bin/pro-heat.mjs <dossier dir>...   (writes ../public/replay/promoves)
import fs from 'fs';
import path from 'path';

import { GRID, PHASES, cellOf, radiantSide } from '../src/lib/coach/heat.js';

const dirs = process.argv.slice(2);
if (!dirs.length) throw new Error('usage: node bin/pro-heat.mjs <dossier dir>...');
const outDir = path.join('..', 'public', 'replay', 'promoves');
fs.mkdirSync(outDir, { recursive: true });

const heroes = {}; // npc -> { games, cells: [phase][cell] }
const files = dirs.flatMap((dir) => fs.readdirSync(dir).filter((x) => x.endsWith('.json')).map((f) => path.join(dir, f)));
for (const f of files) {
  const d = JSON.parse(fs.readFileSync(f));
  if (!d.deaths.length) continue; // a lobby that was never played
  d.players.forEach((p, i) => {
    const npc = (p.hero || '').replace('npc_dota_hero_', '');
    if (!npc) return;
    const h = heroes[npc] || (heroes[npc] = { games: 0, cells: PHASES.map(() => new Array(GRID * GRID).fill(0)), own: PHASES.map(() => []) });
    h.games += 1;
    const own = PHASES.map(() => new Map()); // this game's seconds per cell
    d.track[i].forEach((pos, t) => {
      if (!pos) return;
      const phase = PHASES.findIndex(([a, b]) => t >= a * 60 && t < b * 60);
      const cell = cellOf(radiantSide(pos, p.team));
      h.cells[phase][cell] += 1;
      own[phase].set(cell, (own[phase].get(cell) || 0) + 1);
    });
    own.forEach((m, phase) => m.size && h.own[phase].push(m));
  });
}

// What pros score themselves: each game against the map of all the others, middle value per phase (null under 3 games)
const median = (a) => (a.length >= 3 ? a.sort((x, y) => x - y)[Math.floor(a.length / 2)] : null);
const ownScore = (cells, games) => {
  const total = cells.reduce((a, b) => a + b, 0);
  return median(games.map((m) => {
    const alive = [...m.values()].reduce((a, b) => a + b, 0);
    let onPro = 0;
    for (const [c, n] of m) if (Math.round(((cells[c] - n) / Math.max(1, total - alive)) * 1000) >= 3) onPro += n;
    return Math.round((onPro / alive) * 100);
  }));
};

let written = 0;
for (const [npc, h] of Object.entries(heroes)) {
  // Store per mille of the phase's seconds, so a cell value means "pros spend x/1000 of this phase here"
  const phases = h.cells.map((cells) => {
    const total = cells.reduce((a, b) => a + b, 0) || 1;
    return cells.map((c) => Math.round((c / total) * 1000));
  });
  fs.writeFileSync(path.join(outDir, `${npc}.json`), JSON.stringify({ games: h.games, pros: h.cells.map((cells, i) => ownScore(cells, h.own[i])), phases }));
  written += 1;
}
console.log('heroes', written, 'from', files.length, 'dossiers');
