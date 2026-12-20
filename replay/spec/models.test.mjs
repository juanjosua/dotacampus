// Self-check for the browser side of the trained models: node replay/spec/models.test.mjs
import assert from 'assert';
import { walk } from '../src/lib/coach/winchance.js';
import suggestItems from '../src/lib/coach/itemsuggest.js';
import { riskContext, riskFeatures, RISK_FEATURES } from '../src/lib/coach/risk.js';

// one tree: feature 0 <= 1 goes to leaf 0 (+2), else leaf 1 (-2); missing: 1 left, 0 right, 2 counts as 0
const tree = (miss) => ({ trees: [{ n: [[0, 1, -1, -2, miss]], l: [2, -2] }] });
const sig = (z) => 1 / (1 + Math.exp(-z));
assert.ok(Math.abs(walk(tree(1), [0]) - sig(2)) < 1e-9);
assert.ok(Math.abs(walk(tree(1), [5]) - sig(-2)) < 1e-9);
assert.ok(Math.abs(walk(tree(1), [NaN]) - sig(2)) < 1e-9, 'missing goes left');
assert.ok(Math.abs(walk(tree(0), [NaN]) - sig(-2)) < 1e-9, 'missing goes right');
assert.ok(Math.abs(walk(tree(2), [NaN]) - sig(2)) < 1e-9, 'missing counts as 0');

const model = { heroes: ['sven', 'riki', 'lion'], items: { dust: { b: -3, own: [0, 0, 0], enemy: [0, 4, 0], ally: [0, 0, 0], min10: 0 } } };
const [s] = suggestItems(model, 'sven', ['riki'], [], 30);
assert.ok(s.p > 0.7 && s.because[0] === 'riki', 'enemy Riki pushes dust up');
assert.ok(suggestItems(model, 'sven', ['lion'], [], 30)[0].p < 0.1);

const pos = (x, y) => Array.from({ length: 30 }, () => [x, y, 50]);
const d = {
  players: [...Array(10)].map((_, i) => ({ team: i < 5 ? 'radiant' : 'dire' })),
  track: [...Array(10)].map((_, i) => (i === 0 ? pos(16000, 16000) : i >= 5 && i < 8 ? pos(16500, 16000) : pos(9000, 9000))),
  minutes: [[...Array(10)].map(() => [0, 0, 0, 0, 0, 0, 0, 0, 3])],
  wards: [], deaths: [], items: [],
  buildings: [{ kind: 'tower', team: 'radiant', x: 15000, y: 16000, died: null }],
};
const x = riskFeatures(d, riskContext(d), 0, 10);
assert.strictEqual(x.length, RISK_FEATURES.length);
const f = (name) => x[RISK_FEATURES.indexOf(name)];
assert.strictEqual(f('enemies_1200'), 3);
assert.strictEqual(f('allies_1200'), 0);
assert.strictEqual(f('own_tower'), 1000);
assert.strictEqual(f('hp'), 50);
console.log('models ok');
