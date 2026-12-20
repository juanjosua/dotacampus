#!/usr/bin/env node
// Node runner for the coach extractor: node bin/extract.js <replay.dem> <out.json>
import fs from 'fs';
import extract from '../src/lib/coach/extract.js';

const [,, file, outFile] = process.argv;
console.time('extract');
const dossier = extract(fs.readFileSync(file));
console.timeEnd('extract');
fs.writeFileSync(outFile, JSON.stringify(dossier));
console.log(dossier.matchId, dossier.winner, dossier.duration, 's,', dossier.players.map((p) => p.hero).join(' '));
console.log('deaths', dossier.deaths.length, 'wards', dossier.wards.length, 'items', dossier.items.length, 'minutes', dossier.minutes.length);
