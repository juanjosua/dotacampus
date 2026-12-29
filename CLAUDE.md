@AGENTS.md

# Dotacampus: notes for Claude

A Dota 2 learning site: role playbooks, hero guides, animated map scenarios and pro builds. It is live at https://dotacampus.web.id, and the repo is github.com/juanjosua/dotacampus (branch `main`). README.md lists the npm commands. This file covers what the README does not.

The owner wants to teach Dota decision-making (what to do, when and why), not winrate tables. They do not want to be asked questions during long unattended work: decide, fix and report.

## Stack and layout

- Next.js 16 App Router with `output: "export"`. The site is static, and the VPS runs no Node. TypeScript, Tailwind 4, `motion`, Zod.
- Two root layouts: `src/app/(en)` for English at `/`, and `src/app/id` for Indonesian at `/id`. The route files are thin wrappers over `src/views/*`.
- Content: `src/content/roles/pos1-5.ts` and `src/content/heroes/*.ts`. Zod schemas in `src/schemas/guide.schema.ts` validate them at build time.
- `src/content/heroes/index.ts` is generated: run `python scripts/hero-index.py` after adding a hero.
- The current patch is set in `src/config/patch.ts` (now 7.42).
- Build panel: `src/components/BuildPanel.tsx`, with data in `src/data/builds.json`.
  - 17 heroes have dota2protracker data (no `source` field).
  - Most of the rest have `source: "pro"`, taken from patch-7.42 pro matches on OpenDota.
  - Heroes with too few pro games have `source: "pub"`: the items public players buy most at each stage, from OpenDota's item popularity, with no minutes and no skill order. `scripts/opendota/pub.py . 7.42 <npc...>` writes them and never replaces an existing build.

## Palette

Use only the logo's colours:

| Colour | Hex | Used for |
|---|---|---|
| gold | `#f2b33d` | |
| pale gold | `#ffd98a` | allies on boards |
| flame | `#f58220` | |
| ember | `#e3402a` | enemies, "avoid", outdated |
| crimson | `#9e1f1f` | |
| stone | `#a3a5ae` | evergreen, Tormentor |
| charcoal | `#0d0d10` | |

No green, blue or purple.

## Map and boards

- Boards draw on the real 7.42 map render, `public/map/7.42.webp` (2000×1891 originally).
- Coordinates use viewBox `0 0 100 94.55`, where 1 unit is 20 px of the 2000 px render.
- Named places (towers, camps, `roshTop`, `radJungle`…) are in `src/lib/map.ts`.
- We are always Radiant (bottom-left).
- Useful positions:
  - Mid: `radMidT1` [42,55.2] and `direMidT1` [52.5,44.9].
  - Bot lane: runs along y≈81 from x 27 to 81, then up x≈80.5. `radBotT1` [73.4,80.8], `direBotT1` [80.3,61.1].
  - Top lane: runs along x≈16 and y≈19. `radTopT1` [16.2,39.6], `direTopT1` [24.7,19.1].
  - Roshan pits: `roshTop` [32,37] and `roshBot` [64.5,62.8].
  - Jungles: `radJungle` [53,68] and `direJungle` [54,30].
- Token kinds: `ally`, `enemy`, `allyCreeps`, `enemyCreeps`, `ward`, `sentry`, `smoke`. Arrow tones: `ally`, `enemy`, `neutral`.
- After a new patch, the map needs a new render, and camps and pits must be re-checked against it.

## Indonesian

- Interface strings are in `src/i18n/ui.ts`. The `id` object must have every key that `en` has.
- Guide text is in `src/i18n/id.json`, keyed by a hash of the English string. Changing English text therefore leaves it untranslated until id.json is updated.
- `npm run i18n` lists what is missing, and `build:site` fails if anything is.
- Keep Dota terms in English (last hit, ward, gank, item and spell names). Use the informal "kamu".

## Adding hero guides

1. Write a spec file outside the repo, with a list named `HEROES`. Copy the shape from an existing hero, or read `scripts/hero-gen.py`. The helpers in `scripts/spec_helpers.py` are predefined in every spec:
   - `A(id, at, hero, label)` and `E(id, at, label)` for ally and enemy tokens
   - `K(id, kind, at)` for other tokens
   - `S(title, text, tokens, arrows, focus)` for a step
   - `R(from, to, tone)` for an arrow
2. Run `python scripts/hero-gen.py spec.py`, then `python scripts/hero-index.py`.
3. Check the scenarios against their text:
   ```
   npx tsx --tsconfig tsconfig.json scripts/scenarios/dump.ts
   python scripts/scenarios/draw.py <hero ids>
   ```
   Then look at the images in `scripts/scenarios/out/`. This needs Pillow and Windows' Arial fonts. Typical mistakes: a tower tier that does not match the board, or a hero placed in the wrong lane.
4. Translate:
   - Run `npm run i18n`, then `python scripts/i18n-merge.py missing miss.json`.
   - Write a JSON list of Indonesian strings in the same order.
   - Run `python scripts/i18n-merge.py add tr.json miss.json`.
5. Check: `npx tsc --noEmit`, then `npm run build:site`.
6. Icons: if new items or abilities appear, run `python scripts/sync-icons.py`.

Write all guide text yourself. Never copy text from other sites; take only facts such as builds and timings.

## Game timeline

Hero pages have a "Game timeline" section (`src/components/TimelinePanel.tsx` on the server, `TimelineView.tsx` in the browser). It has four stretches: 0–10, 10–20, 20–30 and 30+ minutes.

- Numbers come from `src/data/timeline.json`. Each stretch shows the median total gold, level and last hits at its end, for all games, won games ("Ahead") and lost games ("Behind").
- The laning heat map uses OpenDota's `lane_pos` for the first 10 minutes. Dire games are turned to Radiant's side.
- Items come from builds.json timings.
- Data refresh:
  ```
  cd scripts/opendota
  python fetch_timeline.py 7.42 <npc...>
  python timeline.py ../.. 7.42 <npc...>
  ```
  The `lane_pos` to map fit is in `timeline.py`. Re-check it on a new map render.
  The numbers come from pro matches only, and `timeline.py` needs at least 5 games, so 55 heroes have none (the page says so). Public matches on the explorer have no per-minute data.
- The written plan is in `src/content/timelines/<id>.ts`. It is optional; the page says when one is missing.
  - Write a spec with `TIMELINES = {id: [4 phases]}`. Each phase has: title, goal, loop, tips (1–4), avoid, ahead, behind.
  - Run `python scripts/timeline-gen.py spec.py`, then `python scripts/hero-index.py`, then translate as above.
  - Give the late phases real advice, not one-word lines.
- All 128 heroes have guides and timeline plans. Bex's facts came from hotspawn and dota2changer; bo3.gg, Liquipedia and Fandom refuse automated access.
- Keep timeline lines full: goal, loop, avoid, ahead and behind at 12 words or more, tips at 7 words or more. Check every claim against the hero's real spells and items, and never mention an item you cannot confirm exists.

## Pro builds

- Fetch rows: `python scripts/opendota/fetch.py <npc names>`. It runs one OpenDota explorer query for many heroes, because the explorer rate-limits.
- Build: `python scripts/opendota/build.py . 7.42 <npc names>`. It writes `src/data/builds.json` and never overwrites existing builds unless you pass `--replace`.
- The cache in `scripts/opendota/cache/` is gitignored and rebuilds itself.
- Heroes mostly played in public games have too few pro games; they use pub builds (see Stack and layout).
- dota2protracker.com shows a bot check to automated access. Do not try to get around it.

## Matchup stats

- `python scripts/opendota/matchups.py . 7.42 <YYYY-MM-DD patch date> [first match id]` builds `src/data/matchups.json` from Divine+ public matches in 5M-id chunks. It sleeps through OpenDota 429s, which can last hours (the limit looks daily), so run it in the background.
- Each 5M-id chunk is cached in `scripts/opendota/cache/mu_*.json`. A chunk the explorer rejects with HTTP 400 is split in half, down to 250k ids. `matchups.json` is rewritten after every chunk, so a run that stalls still leaves usable data.
- `src/components/MatchupStats.tsx` shows best/worst matchups and best allies on the hero page. It hides itself until the file has at least 10000 games.

## Replay viewer (`/replay/`)

- `replay/` is a copy of timkurvers/redota (MIT): a React 17 + webpack app with a JavaScript `.dem` parser that runs in the browser. It is a separate app, not part of the Next build. The header links to it with a plain `<a>`.
- Build it with `cd replay && npm install --ignore-scripts && npm run build:protos && npm run build`. That writes `public/replay/` (committed; the viewer images live only in `public/replay/images`), which `build:site` copies into `site/`. Rebuild after any change under `replay/src`.
- Match ID search asks OpenDota for `replay_url`, then downloads through `/api/replay?replay=<url>` in `deploy/serve.py`. Only `replayNNN.valve.net` and `replayNNN.dota2.com.cn` (Valve's China clusters) `/570/<id>_<salt>.dem[.bz2|.zst]` URLs are allowed. Valve keeps replays for about two weeks, and new ones appear some hours after the match.
- Patch 7.42 replays need the "fixed8" decoder (`fixed8Decoder` in `replay/src/lib/parser/FieldDecoder.js`, ported from dotabuff/manta#182). Without it the parser fails with "cannot read 1 bytes". Self-check: `node replay/spec/fixed8.test.mjs`. When a new patch breaks parsing, check manta and clarity commits for the same fix.
- Rewind and jump: `Parser.jump(tick)` restarts from the last full packet (a complete snapshot Valve writes about once a minute) at or before the target, then reads forward; `Replay.jump` rebuilds the views from the parser's entities. A full packet lists only the string tables that changed since the one before, so each table comes from the latest full packet that has it. A player's hero comes from their own record or, when that stays empty (about 1 in 100 tournament games), from the match's player table (`m_hSelectedHero`). Self-check: `node replay/spec/seek.test.mjs <replay.dem>` (jumping forward, back and forward again must equal playing there).
- `Replay.jump` also calls `game.reset()` (`Game.js`): without it the clock and pause totals from a later point survive a jump back. `m_nTotalPausedTicks` is read whenever it is sent, because Valve leaves it alone during a pause.
- Playback runs on a `requestAnimationFrame` loop with its own float tick target (`useReplayController.jsx`): packets come every other tick, so stepping from `replay.tick` ran 1x at about 1.8x. Speeds up to 16x. Keys: space plays or pauses, left and right jump 10 s.
- Phones: the viewer page is `position: fixed`, the hero bar scales with `zoom`, the minimap and timeline shrink at 600 px and below. From 601 to 1440 px the Coach report and Close links sit above the timeline, because the hero bar reaches the top-right corner there.
- dotaconstants only knows patches up to 7.41, so 7.42 replays use the 7.40 map backdrop.
- The coach ("Gaben") plan is in `D:/ai projects/dota-ai/PLAN.md`.

## Coach report (`/replay/#/matches/<id>/report`)

- `replay/src/lib/coach/extract.js` walks a whole replay once and returns the Match Dossier: per-second hero positions, per-minute net worth/gold/XP/last hits/K/D/A/level, deaths, wards (owner is the hero or the player controller handle) and items (first second a handle shows up in a hero's slots). In the browser it runs in `workers/CoachExtractor.worker.js` (about 20 s per 30-minute game); the dossier is cached in localStorage.
- `replay/src/lib/coach/analyze.js` is pure: dossier + benchmarks + player slot gives grades, mistakes, story, timeline, charts, deaths and item rows. Role is the net worth rank inside the team at 10:00 (top 3 = core). The page is `replay/src/ui/pages/ReportPage.jsx`.
- Node tools: `node replay/bin/extract.js <replay.dem> <out.json>` and `node replay/spec/analyze.test.mjs [dossier.json]` (self-check, prints every player's grade for a real dossier). Valve now serves zstd data under `.dem.bz2` names.
- Benchmarks: `python scripts/opendota/benchmarks.py . 7.42` writes `public/replay/benchmarks.json` from the `cache/tl_<npc>.json` rows of `fetch_timeline.py` (fetch any missing hero first) and the item timings in `src/data/builds.json`. Webpack keeps that file when it cleans `public/replay`.
- The pro deaths, avoidable deaths, observers, time in danger and kill share in the report are medians per role over 5,140 tournament player-games (`PRO` in `analyze.js`). Measure them again with `bin/pro-reports.mjs` after a big patch.
- Checked against OpenDota on match 9155014743: last hits, gold, XP, item times and ward counts match.

## Fights, death replays and pro movement

- `replay/src/lib/coach/teamplay.js` adds fights (two or more deaths within 15 s and 3000 units), ganks, teamplay percentages and death clips (every hero's position for the 20 s before each death of the player) to the report. The report page plays the clips on the minimap, and "Watch in the full replay" opens `#/matches/<id>?t=<seconds>&p=<slot>`, which jumps there with that player's camera.
- Pro movement: `node replay/bin/collect-pro.mjs "D:/ai projects/dota-ai/pro-dossiers" 60 k/3` (run k = 0, 1, 2 side by side; downloads are slow, about 3 to 5 minutes per match) keeps one dossier per recent pro match and skips matches already there. Valve keeps replays for about two weeks, so run it every week. Then `cd replay && node bin/pro-heat.mjs "D:/ai projects/dota-ai/pro-dossiers" "D:/ai projects/dota-ai/ranked-dossiers"` writes `public/replay/promoves/<hero>.json` (32x32 grid per 10-minute phase, from Radiant's side; `pros` = the middle share of time pros themselves spend on those spots, each game scored without itself). The report compares movement once a hero has 3 or more games, and flags OFF_PRO_MAP below 50% in the first 10 minutes. Top players' ranked games are included since they cut false flags on rarely picked heroes from about 13% to 5% of tournament players (each scored on maps without their own game).

## Gaben and the win-chance model

- `deploy/gaben.py`: "Save and ask Gaben" saves the report, then `POST /api/reports/<id>/gaben` asks Claude (`claude-opus-5-5`, server-side refusal fallbacks on, JSON schema output) for a verdict, strengths, focus and 2 or 3 drills, using a fact sheet of the report plus mistakes that recur in the player's last 10 saved games. The fact sheet says in words how each item and number compares with pros (`timing`, `vs_pro`). `problems()` refuses an answer with a number, item or hero that is not in the sheet, a comparison the sheet contradicts, or praise for a number that was behind pros (unless that area is graded A or S): one retry naming the problems, then the template built from the report. Patch rules for the prompt are in `PATCH` (update with `src/config/patch.ts`); display names are in `deploy/names.json` (`node scripts/coach-names.mjs`). No `ANTHROPIC_API_KEY` means template only. The opinion is stored in the report, so share links show it. 30 calls a day per user.
- The key lives in `/etc/dotacampus.env` on the VPS (`ANTHROPIC_API_KEY=...`, read through `EnvironmentFile=` in the service). The service runs from `/opt/dotacampus/.venv`, which `setup.sh` creates and fills from `deploy/requirements.txt`.
- Drills (`DRILLS`, `drills_for` in gaben.py): at most 3, one per kind of mistake, worst first, each with "This game: ..." from the mistake titles; supports get an item plan instead of a farm route. The check refuses an answer whose drills are not exactly those, in that order. Never put a time limit in a drill: the deaths can be at any minute.
- Self-checks: `python deploy/test_gaben.py` (no API calls) and `python deploy/test_coach_api.py`.
- Training data for our own coach model: every Claude answer (accepted, and rejected by the check) is saved in the `gaben_examples` table with its fact sheet, origin `user` or `pro`, and `PROMPT_VERSION` (bump it when the prompt or fact sheet changes). No user ids are stored. `python deploy/export_examples.py <coach.db> <out dir>` writes `sft.jsonl` (system, fact sheet, answer, and a `weight`: tournament games 1, ranked games 0.5) and `dpo.jsonl` (rejected answer and accepted rewrite of one fact sheet).
- Pro examples, built offline: `node replay/bin/pro-reports.mjs "D:/ai projects/dota-ai/pro-dossiers" reports.jsonl`, then `python deploy/build_examples.py reports.jsonl examples.db --dry-run` for the count and a cost estimate, and without `--dry-run` (needs `ANTHROPIC_API_KEY`, paid) to ask Claude. It resumes where it stopped. After a new `PROMPT_VERSION`, run it once with `--recheck`: old answers that pass today's check are carried over, the rest are rewritten by the next normal run.
- Single-decision examples (`replay/src/lib/coach/moments.js`, `deploy/moments.py`, self-check `python deploy/test_moments.py`): per death, what the team could know 10 s before (`before`, with `danger_signals` worked out in code) apart from what happened (`after`). `node replay/bin/pro-moments.mjs moments.jsonl <dossier dirs>` (dossiers with `seen` only, at most 2 per player), then `python deploy/moments.py moments.jsonl moments.db --ollama qwen2.5:14b`, then `--export`. Tested alone on 2026-12-25: a 7B adapter trained on 1,444 of them passes the check on 75 of 80 held-out moments, the plain 7B on 46. Trained together with the full-game examples (runs/v4, scored 2026-12-28, one try each, current checks): 72 of 80 held-out moments (plain 7B 46, teacher 53) and 92 of 97 full-game answers (earlier adapter 79, plain 72, teacher 65). It runs in Ollama as `gaben-v4` (86 of 98 and 68 of 80 there; packed with dota-ai/train/merge.py and to_gguf.py). Not deployed.
- Without Claude: add `--ollama qwen2.5:14b` to `build_examples.py` to have a local open model write the answers (`gaben.ask_ollama`, free). On the RTX 3060 it takes about 16 s per answer at `num_ctx` 5120, which keeps the 14B fully on the GPU; a reply that fills the context is refused, because Ollama silently cuts the start of a long prompt. The builder stops by itself after 3 reports in a row with no answer at all (Ollama not running), so run it again once Ollama is up. The dataset lives in `D:/ai projects/dota-ai/gaben-data/` (`pro-reports.jsonl`, `examples.db`); the `model` column says who wrote each answer.

## Trained models (our own, from pro games)

All three live in `public/replay/benchmarks.json` (`benchmarks.py` keeps them when it rewrites the file) and run in the browser. Boosted trees are exported as `[feature, threshold, left, right, missing]` nodes and walked by `walk()` in `replay/src/lib/coach/winchance.js`; each training script checks that this walk gives LightGBM's own answers. Self-check for the browser side: `node replay/spec/models.test.mjs`. Python needs `lightgbm` and `scikit-learn`.

- Win chance (`win`): `python scripts/opendota/winmodel.py . 7.41 7.42`. LightGBM on about 9,600 parsed pro games from OpenDota: minute, net worth and XP lead, towers and barracks lost each side, Aegis. Held-out accuracy 0.733; buildings and Aegis add only a little over the leads alone. The report draws the curve and turns 15-point swings within 2 minutes into story lines that name kills, buildings and Roshan.
- Situational items (`items_model`): `python scripts/opendota/itemmodel.py . 7.41 7.42`. One logistic regression per item on about 96,000 pro player-games (own hero, enemy and allied heroes, game length). The report lists items with a 60% or higher pro buy chance that the player never bought, and the enemy heroes that push each one up. Detection items are skipped when the team had detection.
- Death risk (`risk`): `node replay/bin/risk-features.mjs "D:/ai projects/dota-ai/pro-dossiers" rows.csv`, then `python scripts/opendota/riskmodel.py . rows.csv`. LightGBM on our own pro dossiers: the chance to die within 10 s from positions, HP, towers, wards and levels (features in `replay/src/lib/coach/risk.js`, shared by training and the report). Trained and applied on what the player's team could know: enemies seen in the last 10 seconds, no enemy wards (only dossiers with sight data count). Held-out AUC 0.933 on 270 games; the earlier all-seeing model scored 0.925 on the same question. A death is avoidable if the old rule says so (alone, enemy half, no vision or before 20:00), or if the risk 5–15 s before was above the pros' 80th percentile for their own deaths. The survival table shows "Time in danger": the share of alive time riskier than 90% of pro seconds (10% over all pros; the report compares with 8% for cores and 12% for supports). Retrain as the collector adds games.
- Dossiers are version 4. Since 4, `deaths` follows the scoreboard (`m_iDeaths`): Aegis and Reincarnation are no deaths, and a death bought back within the same second is one. `final` holds the scoreboard at the end, because `minutes` stops at the last full minute. Checked against OpenDota on 6 games: every kill, death, assist, last hit, deny and level matched. Buildings, Roshan, Aegis, ward and item times also match (item times within 5 s in 9 of 10 cases). Aghanim's Shard is used up when bought and shows in the inventory in only about half the cases, so the report never calls it (or Aghanim's Blessing or a Moon Shard) "not bought". Older pro dossiers had their revivals moved from `deaths` to `reborn` on 2026-12-27 (1,807 of 141,457 deaths) and have no `final`. `seen` (new in 3) holds, per hero, the seconds it came into and went out of the enemy team's sight, read from `m_bNPCVisibleState` on `CDOTA_DataRadiant`/`CDOTA_DataDire` (bit = entity index). The report judges a death only by enemies the team had seen in the last 10 s (`riskFeatures(..., knownOnly)`), and says how many living enemies were out of sight. The risk model is trained the same way; tripling its games with ranked ones (813) moved the held-out AUC only from 0.9317 to 0.9322, so it was not retrained. Dossiers without `seen` work as before. Since version 2: per-second HP, buildings with death times, Roshan deaths, and the inventory with cooldowns at each death (for "save item ready but unused"). Older dossiers still work (missing values), and the report extracts a cached v1 dossier again. `collect-pro.mjs` collects v1 dossiers again while Valve still has the replay. `D:/ai projects/dota-ai/llm-training/dota_dem_pipeline.py` keeps the replays themselves (README there) and writes version 3 dossiers with `bin/extract-xz.mjs`: tournament games to `pro-dossiers`, top players' ranked games to `ranked-dossiers`.
- Windows Task Scheduler runs `replay/bin/collect-pro-daily.cmd` ("Dotacampus pro collector", 04:00 daily, three shards). Retraining, the heat maps and the deploy are still manual.

## Accounts and saved reports

- `deploy/coach_api.py` (stdlib only, called from `serve.py` for `/api/*` except the replay proxy): register/login with scrypt passwords and an HttpOnly `dc_session` cookie, saved reports (one per user, match and hero; anyone with the id can read it, which is the share link `/replay/#/r/<id>`), and goals. POSTs must be JSON, which blocks cross-site form posts. Ten failed logins per IP lock that IP out for 15 minutes.
- The database is SQLite in `$STATE_DIRECTORY/coach.db`: `/var/lib/dotacampus` on the VPS (`StateDirectory=` in the service), `data/coach.db` locally (gitignored). Back it up before risky server changes.
- Self-check: `python deploy/test_coach_api.py` (throwaway database).
- Pages: `replay/src/ui/pages/coach/` (Account, SharedReportPage, ProgressPage). The progress page works out trends, recurring mistakes and the death file in the browser from the saved reports.

## Deploy

1. Run `npm run build:site`. It writes `site/`, which is committed.
2. Commit.
3. Run `bash deploy/deploy.sh`. It needs a clean tree and the SSH key for `root@169.58.44.32 -p 20500`. It pushes, then the VPS runs `git pull` and restarts the systemd service `dotacampus` on 127.0.0.1:8003, behind a Cloudflare tunnel.
4. Check the live pages with curl: `https://dotacampus.web.id/heroes/<id>/` and `/id/heroes/<id>/`.

Commit messages end with the Claude co-author line. Pipe `git add` output to /dev/null to skip the flood of CRLF warnings.

## Browser checks

Phones: `.grid > * { min-width: 0 }` in `globals.css` stops one wide row (a matchup table) from widening a whole grid column, and the header nav scrolls sideways on its own instead of the page. To check every page for sideways scroll, load each page in a 320 px and a 375 px iframe and compare `documentElement.scrollWidth` with the width.

The Claude browser pane often blocks animations when it is hidden. Boards draw their tokens without animation on first paint on purpose, so a still board there is not a bug.
