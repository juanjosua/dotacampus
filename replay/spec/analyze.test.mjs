// Self-check for the coach report (run: node spec/analyze.test.mjs [dossier.json]).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import analyze, { letter, clock } from '../src/lib/coach/analyze.js';
import { RISK_FEATURES, riskContext, riskFeatures, seenLately } from '../src/lib/coach/risk.js';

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
assert.equal(r.mistakes.find((m) => m.tag === 'CS_BEHIND').detail.startsWith('Pros on '), r.benchmark.source === 'hero', 'role numbers are not called this hero\'s');
assert.ok(r.deaths[0].avoidable);
{
  const final = minutes[11].map((x, i) => (i === 0 ? [...x.slice(0, 5), 7, 1, 9, 5] : x));
  const fight = analyze({ ...dossier, final }, bench, 0).areas.find((x) => x.key === 'fight');
  assert.equal(fight.rows[1].you, '7 / 9', 'kills of the last, unfinished minute count');
}
assert.ok(r.mistakes.some((m) => m.tag === 'MISSED_DETECTION'), 'riki on enemy team, no detection');
assert.ok(r.grade.score >= 0 && r.grade.score <= 100);
assert.equal(r.clips.length, 1); assert.equal(r.clips[0].frames.length, 23);
assert.equal(r.ganks.ganked.length, 0, 'nobody around in the synthetic game');
assert.equal(r.teamplay.withAllyPct, 100, 'all heroes stand on one spot');

// Fog of war: an enemy counts as known for 10 seconds after leaving sight, and hidden enemies raise no risk
{
  const sight = { seen: [[], [10, 20, 50]] };
  assert.deepEqual([5, 10, 29, 30, 49, 50, 900].map((t) => seenLately(sight, 1, t)), [false, true, true, false, false, true, true]);
  assert.equal(seenLately({}, 1, 5), null, 'old dossiers have no sight data');
  const hidden = { ...dossier, seen: players.map(() => []) };
  const ctx = riskContext(dossier);
  const [all, known] = [riskFeatures(hidden, ctx, 0, 290), riskFeatures(hidden, ctx, 0, 290, true)];
  const at = (x, name) => x[RISK_FEATURES.indexOf(name)];
  assert.equal(at(all, 'enemies_1200'), 5); assert.equal(at(known, 'enemies_1200'), 0);
  assert.equal(at(known, 'alive_enemies'), 5, 'how many are alive is on the scoreboard');
  assert.deepEqual(riskFeatures(dossier, ctx, 0, 290, true), riskFeatures(dossier, ctx, 0, 290), 'no sight data: nothing changes');
  const d = analyze(hidden, bench, 0);
  assert.equal(d.deaths[0].missing, 5);
  assert.ok(d.mistakes.some((m) => m.detail.includes('5 living enemies had been out of sight')));
  assert.equal(r.deaths[0].missing, null);
}

// Power Treads on time: the Phase Boots other pros buy are neither late nor missing
{
  const boots = { ...bench, items: { ...bench.items, phantom_lancer: { 1: [['power_treads', 6], ['phase_boots', 6]] } } };
  const buy = (...items) => analyze({ ...dossier, items: items.map(([item, t]) => ({ p: 0, item, t })) }, boots, 0);
  const treads = buy(['power_treads', 360], ['phase_boots', 690]);
  assert.deepEqual(treads.items.map((i) => i.key), ['power_treads']);
  assert.ok(!treads.mistakes.some((m) => m.tag === 'LATE_CORE_ITEM'));
  const own = buy(['tranquil_boots', 300], ['phase_boots', 2000]);
  assert.ok(!own.items.some((i) => i.key === 'phase_boots') && !own.mistakes.some((m) => m.tag === 'LATE_CORE_ITEM'), 'a second pair is not a late first pair');
  assert.deepEqual(buy().items.map((i) => i.key), ['power_treads'], 'no boots at all: one missing pair, not two');
  assert.ok(buy(['phase_boots', 690]).mistakes.some((m) => m.title.startsWith('Phase Boots came')), 'really late boots still count');
  const parts = { ...boots, items: { ...bench.items, phantom_lancer: { 1: [['yasha', 9], ['manta', 10], ['aghanims_shard', 11]] } } };
  const rows = (...items) => analyze({ ...dossier, items: items.map((item) => ({ p: 0, item, t: 600 })) }, parts, 0).items.map((i) => i.key);
  assert.deepEqual(rows('manta'), ['manta'], 'Yasha went straight into Manta, and a used-up Shard leaves no trace');
  assert.deepEqual(rows(), ['yasha', 'manta'], 'really missing items stay');
}

if (process.argv[2]) {
  const real = JSON.parse(fs.readFileSync(process.argv[2]));
  for (let s = 0; s < 10; s++) {
    const x = analyze(real, bench, s);
    console.log(JSON.stringify(x.teamplay), x.fights.filter(f=>f.present).length, x.ganks.ganked.length, x.ganks.kills.length, JSON.stringify(x.clips).length);
    console.log(x.player.hero, x.player.role, x.grade.letter, x.grade.score, x.areas.map((a) => `${a.key}:${a.letter}`).join(' '), '|', x.mistakes.map((m) => m.tag).join(','));
  }
  console.log(JSON.stringify(analyze(real, bench, 1), null, 1).slice(0, 2500));
}
console.log('analyze ok');
// Heat-map cells: Radiant fountain area is bottom left, Dire turned onto the same cell
import { cellOf, radiantSide, GRID } from '../src/lib/coach/heat.js';
assert.equal(cellOf([16384 - 9000, 16384 - 9000]), 0);
assert.equal(cellOf(radiantSide([16384 + 9000, 16384 + 9000], 'dire')), 0);
assert.equal(cellOf([16384 + 9000, 16384 + 9000]), GRID * GRID - 1);
console.log('heat ok');
