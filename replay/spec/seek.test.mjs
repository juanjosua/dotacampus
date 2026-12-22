// Self-check for Replay.jump(): rewinding or jumping must give the same state as playing there.
// node spec/seek.test.mjs <replay.dem>
import fs from 'fs';
import assert from 'assert';

import Replay from '../src/lib/replay/Replay.js';

const file = process.argv[2];
if (!file) throw new Error('usage: node spec/seek.test.mjs <replay.dem>');
const buffer = fs.readFileSync(file);

const state = (r) => ({
  time: r.game.time,
  phase: r.game.phase,
  heroes: r.units.filter((u) => u.type === 'hero' && !u.isIllusion)
    .map((u) => [u.handle, Math.round(u.position.x), Math.round(u.position.y), u.hp, u.level, u.itemHandles?.join()].join(':')).sort(),
  // the 10 players only: spectators and casters who join mid-game are kept differently and are not shown
  players: r.players.filter((p) => p.isPlayer).map((p) => [p.id, p.name, p.teamID, p.kills, p.deaths, p.networth, p.hero?.handle].join(':')).sort(),
  abilities: r.abilities.filter((a) => a.ownerHandle).map((a) => [a.handle, a.level].join(':')).sort(),
});

const played = new Replay(buffer);
played.start();
const end = played.lastTick;
const targets = [0.35, 0.7].map((f) => Math.round(end * f));
const truth = targets.map((t) => { played.seek(t); return state(played); });
console.log('full packets', played.parser.fullPackets.length, 'targets', targets);

const jumper = new Replay(buffer);
jumper.start();
jumper.jump(targets[1]); // far forward
assert.deepStrictEqual(state(jumper), truth[1], 'forward jump differs from playing');
jumper.jump(targets[0]); // backward
assert.deepStrictEqual(state(jumper), truth[0], 'rewind differs from playing');
jumper.jump(targets[1]); // and forward again
assert.deepStrictEqual(state(jumper), truth[1], 'second forward jump differs');
assert.ok(truth[1].heroes.length >= 2, 'no heroes found: the check would prove nothing');
console.time('rewind');
jumper.jump(targets[0]);
console.timeEnd('rewind');
console.log('seek ok');
