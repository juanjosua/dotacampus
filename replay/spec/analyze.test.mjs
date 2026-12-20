// Self-check for the coach report (run: node spec/analyze.test.mjs [dossier.json]).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import analyze, { letter, clock } from '../src/lib/coach/analyze.js';

assert.equal(letter(95), 'S'); assert.equal(letter(66), 'B'); assert.equal(letter(10), 'F');
assert.equal(clock(125), '2:05');

const bench = JSON.parse(fs.readFileSync(new URL('../../public/replay/benchmarks.json', import.meta.url)));
// Tiny synthetic 11-minute game: player 0 farms half as well as pros and dies alone in the enemy half
const P = (team, hero) => ({ team, hero: `npc_dota_hero_${hero}`, name: hero });
const players = [P('radiant', 'phantom_lancer'), P('radiant', 'lion'), P('radiant', 'axe'), P('radiant', 'lina'), P('radiant', 'oracle'),
  P('dire', 'riki'), P('dire', 'sven'), P('dire', 'pudge'), P('dire', 'zuus'), P('dire', 'jakiro')];
const row = (nw, lh) => [nw, nw, nw, lh, 0, 0, 0, 0, 5];
const minutes = Array.from({ length: 12 }, (_, m) => players.map((p, i) => row(1000 + m * (500 - i * 20), i === 0 ? m * 3 : m * 4)));
const track = players.map(() => Array.from({ length: 700 }, () => [8000, 8000]));
const dossier = { players, minutes, track, duration: 700, winner: 'dire', items: [], wards: [], deaths: [{ t: 300, p: 0, x: 20000, y: 20000 }] };
const r = analyze(dossier, bench, 0);
assert.equal(r.player.role, 'core');
assert.ok(r.mistakes.some((m) => m.tag === 'CS_BEHIND'));
assert.ok(r.deaths[0].avoidable);
assert.ok(r.mistakes.some((m) => m.tag === 'MISSED_DETECTION'), 'riki on enemy team, no detection');
assert.ok(r.grade.score >= 0 && r.grade.score <= 100);

if (process.argv[2]) {
  const real = JSON.parse(fs.readFileSync(process.argv[2]));
  for (let s = 0; s < 10; s++) {
    const x = analyze(real, bench, s);
    console.log(x.player.hero, x.player.role, x.grade.letter, x.grade.score, x.areas.map((a) => `${a.key}:${a.letter}`).join(' '), '|', x.mistakes.map((m) => m.tag).join(','));
  }
  console.log(JSON.stringify(analyze(real, bench, 1), null, 1).slice(0, 2500));
}
console.log('analyze ok');
