#!/usr/bin/env node
// Daily pro collector: downloads recent pro replays from Valve (via OpenDota's replay_url), runs the
// coach extractor on each and keeps only the dossier JSON (about 250 KB), then deletes the replay.
// Valve keeps replays for about two weeks, so run it at least weekly.
// Usage: node bin/collect-pro.mjs <out dir> [max matches=150] [shard k/n, to run n copies side by side]
import fs from 'fs';
import path from 'path';
import { decompress } from 'fzstd';
import bzip2 from 'seek-bzip';

import extract from '../src/lib/coach/extract.js';

const [,, outDir, maxArg = '150', shardArg = '0/1'] = process.argv;
const [shard, shards] = shardArg.split('/').map(Number);
if (!outDir) throw new Error('usage: node bin/collect-pro.mjs <out dir> [max]');
const MAX = +maxArg;
const UA = { 'User-Agent': 'dotacampus-coach-collector' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(outDir, { recursive: true });

async function json(url, tries = 5) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: UA }).catch(() => null);
    if (res?.ok) return res.json();
    await sleep(res?.status === 429 ? 60000 : 5000);
  }
  throw new Error(`failed ${url}`);
}

function unpack(buf) {
  if (buf[0] === 0x28 && buf[1] === 0xb5 && buf[2] === 0x2f && buf[3] === 0xfd) return decompress(buf);
  if (buf[0] === 0x42 && buf[1] === 0x5a && buf[2] === 0x68) return bzip2.decode(Buffer.from(buf));
  return buf; // already a plain .dem
}

const now = Date.now() / 1000;
// Dossiers from an older extractor are collected again while Valve still has the replay
const DOSSIER_VERSION = 2;
const isCurrent = (f) => { try { return JSON.parse(fs.readFileSync(path.join(outDir, f))).v >= DOSSIER_VERSION; } catch { return false; } };
const done = new Set(fs.readdirSync(outDir).filter((f) => f.endsWith('.json') && isCurrent(f)).map((f) => f.split('.')[0]));
let saved = 0;
let lessThan = '';
while (saved < MAX) {
  const page = await json(`https://api.opendota.com/api/proMatches${lessThan}`);
  if (!page.length) break;
  lessThan = `?less_than_match_id=${page[page.length - 1].match_id}`;
  for (const m of page) {
    if (saved >= MAX) break;
    const age = now - m.start_time;
    if (age > 13 * 86400) { console.log('older than Valve keeps replays, stopping'); process.exit(0); }
    if (age < 8 * 3600 || m.match_id % shards !== shard || done.has(String(m.match_id))) continue;
    done.add(String(m.match_id));
    try {
      await sleep(1100); // OpenDota free tier: 60 calls a minute
      const info = await json(`https://api.opendota.com/api/matches/${m.match_id}`);
      if (!info.replay_url) { console.log(m.match_id, 'no replay url'); continue; }
      const res = await fetch(info.replay_url, { headers: UA });
      if (!res.ok) { console.log(m.match_id, 'replay', res.status); continue; }
      const dem = unpack(new Uint8Array(await res.arrayBuffer()));
      const t = Date.now();
      const dossier = extract(dem);
      dossier.patch = info.patch;
      dossier.league = m.league_name;
      fs.writeFileSync(path.join(outDir, `${m.match_id}.json`), JSON.stringify(dossier));
      saved += 1;
      console.log(m.match_id, 'ok', Math.round((Date.now() - t) / 1000), 's', saved, '/', MAX);
    } catch (e) {
      console.log(m.match_id, 'error', String(e.message || e).slice(0, 200));
    }
  }
}
console.log('saved', saved);
