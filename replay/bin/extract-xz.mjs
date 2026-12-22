#!/usr/bin/env node
// Match Dossier of one replay from standard input, for replays the downloader keeps compressed.
// Usage: xz -dc <file>.dem.xz | node bin/extract-xz.mjs <out.json> [league] [patch]
import fs from 'fs';
import extract from '../src/lib/coach/extract.js';

const [,, out, league, patch] = process.argv;
if (!out) throw new Error('usage: node bin/extract-xz.mjs <out.json> [league] [patch]');
const chunks = [];
for await (const c of process.stdin) chunks.push(c);
const dossier = extract(new Uint8Array(Buffer.concat(chunks)));
if (dossier.players.length !== 10 || dossier.players.some((p) => !p.hero)) throw new Error(`only ${dossier.players.filter((p) => p.hero).length} players with a hero`);
if (!dossier.deaths.length) throw new Error('nobody died: a lobby that was never played');
if (league) dossier.league = league;
if (patch) dossier.patch = Number(patch);
fs.writeFileSync(`${out}.tmp`, JSON.stringify(dossier));
fs.renameSync(`${out}.tmp`, out);
