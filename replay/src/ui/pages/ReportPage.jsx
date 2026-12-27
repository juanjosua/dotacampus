import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';

import ContentPage from './templates/ContentPage.jsx';
import Link from '../components/Link.jsx';
import Worker from '../../workers/CoachExtractor.worker.js';
import analyze, { clock } from '../../lib/coach/analyze.js';
import db from '../../lib/database/index.js';
import { heroesByName, itemsByName } from '../../lib/definitions/index.js';
import { useAsyncEffect, useTitle } from '../hooks/index.js';
import * as api from '../../lib/coach/api.js';
import { AccountBar, LoginBox, useAccount } from './coach/Account.jsx';
import {
  DeathClips, GabenSection, MovementSection, TeamplaySection,
} from './coach/ReportExtras.jsx';

// Dotacampus palette
export const C = {
  gold: '#f2b33d', pale: '#ffd98a', flame: '#f58220', ember: '#e3402a', crimson: '#9e1f1f', stone: '#a3a5ae', charcoal: '#0d0d10',
};
const GRADE_COLOR = { S: C.pale, A: C.gold, B: C.flame, C: C.stone, D: C.ember, F: C.crimson };
const MAP = { center: 16384, size: 19134, id: '7.40' };
const DOSSIER_KEY = (id) => `coach:dossier:${id}`;
const ME_KEY = 'coach:me';

export const heroName = (npc) => heroesByName[`npc_dota_hero_${npc}`]?.localized_name || npc.replace(/_/g, ' ');
export const itemName = (key) => itemsByName[key]?.dname || key.replace(/_/g, ' ');

export const Page = styled(ContentPage)`
  section { margin: 2em 0; }
  h2 { color: ${C.gold}; }
  table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
  td, th { padding: 5px 8px; border-bottom: 1px solid rgba(255,255,255,.08); text-align: left; }
  th { color: ${C.stone}; font-weight: normal; }
  .muted { color: ${C.stone}; }
  .card { background: rgba(13,13,16,.75); border: 1px solid rgba(242,179,61,.25); border-radius: 10px; padding: 14px 18px; margin: 10px 0; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 14px; }
  button.pick { background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); color: #fff; padding: 8px 10px; border-radius: 8px; cursor: pointer; text-align: left; }
  button.pick:hover { border-color: ${C.gold}; }
`;

export const Grade = ({ letter: l, big }) => (
  <span style={{ color: GRADE_COLOR[l], fontWeight: 700, fontSize: big ? '4rem' : '1.2rem', lineHeight: 1 }}>{l}</span>
);

// Line chart of the player against the pro interquartile band and median
const Chart = ({ title, you, pro: fullPro, max: fixedMax = null, note = null }) => {
  const pro = fullPro.slice(0, you.length + 5); // a little pro curve past the game end, not 50 minutes
  const W = 300; const H = 150; const n = Math.max(you.length, pro.length);
  if (n < 2) return null;
  const max = fixedMax || Math.max(1, ...you, ...pro.map((p) => p[2]));
  const x = (i) => (i / (n - 1)) * W;
  const y = (v) => H - (v / max) * H;
  const line = (vals) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const band = pro.length
    ? `${line(pro.map((p) => p[2]))}L${pro.map((p, i) => [i, p[0]]).reverse().map(([i, v]) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('L')}Z`
    : '';
  return (
    <div className="card">
      <strong>{title}</strong>
      <svg viewBox={`0 0 ${W} ${H + 14}`} width="100%" role="img" aria-label={`${title}: you against pros`}>
        {band && <path d={band} fill={C.stone} opacity="0.18" />}
        {pro.length > 0 && <path d={line(pro.map((p) => p[1]))} fill="none" stroke={C.stone} strokeDasharray="4 3" />}
        <path d={line(you)} fill="none" stroke={C.gold} strokeWidth="2" />
        <text x="0" y={H + 12} fill={C.stone} fontSize="10">0:00</text>
        <text x={W} y={H + 12} fill={C.stone} fontSize="10" textAnchor="end">{n - 1}:00</text>
      </svg>
      <div className="muted" style={{ fontSize: '0.8rem' }}>
        {note || <><span style={{ color: C.gold }}>━</span> you · <span>┅</span> pro median · shaded: middle half of pro games</>}
      </div>
    </div>
  );
};

const toPct = (v) => `${(0.5 + (v - MAP.center) / MAP.size) * 100}%`;
export const DeathMap = ({ deaths, wards }) => (
  <div className="card">
    <strong>Deaths and wards</strong>
    <div style={{ position: 'relative', width: '100%', maxWidth: 420, aspectRatio: '1', marginTop: 8 }}>
      <img src={`./images/minimap/${MAP.id}.webp`} alt="Minimap" style={{ width: '100%', height: '100%', display: 'block' }} />
      {wards.map((w) => (
        <span
          key={`w${w.t}${w.x}`}
          title={`${w.kind === 'obs' ? 'Observer' : 'Sentry'} at ${clock(w.t)}`}
          style={{
            position: 'absolute', left: toPct(w.x), bottom: toPct(w.y), width: 9, height: 9, borderRadius: '50%',
            transform: 'translate(-50%, 50%)', background: w.kind === 'obs' ? C.gold : C.stone, border: '1px solid #000',
          }}
        />
      ))}
      {deaths.map((d) => (
        <span
          key={`d${d.t}`}
          title={`${d.avoidable ? 'Avoidable death' : 'Death'} at ${clock(d.t)}`}
          style={{
            position: 'absolute', left: toPct(d.x), bottom: toPct(d.y), transform: 'translate(-50%, 50%)',
            color: d.avoidable ? C.ember : C.pale, fontWeight: 700, fontSize: 18, textShadow: '0 0 3px #000',
          }}
        >
          ✕
        </span>
      ))}
    </div>
    <div className="muted" style={{ fontSize: '0.8rem' }}>
      <span style={{ color: C.ember }}>✕</span> avoidable death · <span style={{ color: C.pale }}>✕</span> other death ·
      {' '}<span style={{ color: C.gold }}>●</span> observer · <span style={{ color: C.stone }}>●</span> sentry
    </div>
  </div>
);

// Pro movement heat map of a hero: undefined while loading, false when there is none
export const useHeat = (hero) => {
  const [heat, setHeat] = useState(undefined);
  useEffect(() => {
    if (!hero) return;
    setHeat(undefined);
    fetch(`./promoves/${hero}.json`).then((r) => (r.ok ? r.json() : false)).then(setHeat).catch(() => setHeat(false));
  }, [hero]);
  return heat;
};

export const Report = ({ report, gabenState = null }) => {
  const heat = useHeat(report.player.hero);
  const { player, grade, areas } = report;
  const d2pt = `https://dota2protracker.com/hero/${encodeURIComponent(heroName(player.hero))}`;
  return (
    <>
      <section className="card" style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center' }}>
          <Grade letter={grade.letter} big />
          <div className="muted">{grade.score}/100</div>
        </div>
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1 style={{ margin: 0 }}>{heroName(player.hero)} <span className="muted" style={{ fontSize: '1rem' }}>{player.name}</span></h1>
          <p className="muted" style={{ margin: '4px 0' }}>
            {player.role === 'core' ? 'Core' : 'Support'} · {player.team} · {player.won === null ? 'result unknown' : player.won ? 'won' : 'lost'} · {clock(report.duration)}
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {areas.map((a) => <span key={a.key}>{a.label} <Grade letter={a.letter} /></span>)}
          </div>
        </div>
      </section>

      <GabenSection gaben={report.gaben} state={gabenState} />

      <section>
        <h2>Story of the game</h2>
        {report.story.map((s) => <p key={s}>{s}</p>)}
      </section>

      <section className="grid">
        <div className="card" style={{ borderColor: C.ember }}>
          <strong style={{ color: C.ember }}>Your biggest mistake</strong>
          {report.biggest ? (
            <>
              <p><strong>{report.biggest.title}</strong>{!report.biggest.title.includes(clock(report.biggest.t)) && ` (${clock(report.biggest.t)})`}</p>
              <p>{report.biggest.detail}</p>
              <p><span style={{ color: C.gold }}>Fix:</span> {report.biggest.fix}</p>
            </>
          ) : <p>No clear mistake found by the checks. Look at the area tables for small gains.</p>}
        </div>
        <div className="card" style={{ borderColor: C.gold }}>
          <strong style={{ color: C.gold }}>Rule for your next game</strong>
          <p style={{ fontSize: '1.15rem' }}>{report.rule}</p>
          <p className="muted">
            Pro play on this hero: <Link to={d2pt}>dota2protracker</Link> · <a href={`/heroes/${player.hero}/`} style={{ color: C.flame }}>Dotacampus guide</a>
          </p>
        </div>
      </section>

      <section>
        <h2>All mistakes</h2>
        {report.mistakes.length === 0 && <p className="muted">None found.</p>}
        {report.mistakes.map((m) => (
          <div className="card" key={`${m.tag}${m.t}`}>
            <strong>{clock(m.t)} · {m.title}</strong>
            <p style={{ margin: '4px 0' }}>{m.detail}</p>
            <p style={{ margin: 0 }}><span style={{ color: C.gold }}>Fix:</span> {m.fix}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Timeline</h2>
        <table>
          <tbody>
            {report.timeline.map((e) => (
              <tr key={`${e.t}${e.kind}${e.text}`}>
                <td style={{ width: 60 }}>{clock(e.t)}</td>
                <td style={{ color: e.kind === 'mistake' ? C.ember : e.kind === 'item' ? C.gold : e.kind === 'ward' ? C.stone : C.pale }}>
                  {e.kind === 'item' ? itemName(e.text.replace(/ /g, '_')) : e.text}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Area by area</h2>
        <p className="muted">
          Pro numbers: {report.benchmark.source === 'hero' ? `${report.benchmark.games} patch 7.42 pro games on this hero in this role` : `all 7.42 pro ${player.role}s (too few games on this hero)`}.
        </p>
        <div className="grid">
          {areas.map((a) => (
            <div className="card" key={a.key}>
              <strong>{a.label} <Grade letter={a.letter} /></strong> <span className="muted">{a.score}/100</span>
              <table>
                <thead><tr><th /><th>You</th><th>Pro</th></tr></thead>
                <tbody>
                  {a.rows.map((r) => (
                    <tr key={r.label}>
                      <td>{a.key === 'items' ? itemName(r.label.replace(/ /g, '_')) : r.label}</td>
                      <td>{r.you}{r.unit}</td>
                      <td className="muted">{r.pro ?? '–'}{r.pro != null ? r.unit : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Gold, last hits and XP against pros</h2>
        <div className="grid">
          <Chart title="Gold earned" you={report.charts.gold.you} pro={report.charts.gold.pro} />
          <Chart title="Last hits" you={report.charts.lh.you} pro={report.charts.lh.pro} />
          <Chart title="Experience" you={report.charts.xp.you} pro={report.charts.xp.pro} />
          {report.win && (
            <Chart
              title={`Your team's win chance (now ${report.win.curve[report.win.curve.length - 1]}%)`}
              you={report.win.curve}
              pro={report.win.curve.map(() => [50, 50, 50])}
              max={100}
              note="━ win chance from net worth and XP lead, by a model fitted on pro games · ┅ 50%"
            />
          )}
          <DeathMap deaths={report.deaths} wards={report.wards} />
        </div>
      </section>

      <MovementSection report={report} heat={heat} />
      <TeamplaySection report={report} />
      <DeathClips report={report} />

      <section>
        <h2>Items</h2>
        <table>
          <thead><tr><th>Item</th><th>You</th><th>Pro</th><th /></tr></thead>
          <tbody>
            {report.items.filter((r) => r.t !== null || r.proMin * 60 <= report.duration).map((r) => (
              <tr key={r.key}>
                <td>{itemName(r.key)}</td>
                <td>{r.t === null ? <span className="muted">not bought</span> : clock(r.t)}</td>
                <td className="muted">{r.proMin}:00</td>
                <td style={{ color: r.late > 5 ? C.ember : r.late !== null && r.late <= 0 ? C.gold : C.stone }}>
                  {r.late === null ? '' : r.late >= 1 ? `${Math.round(r.late)} min late` : 'on time'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {report.missed.map((m) => (
          <p key={m.key}><span style={{ color: C.ember }}>Missed {itemName(m.key)}:</span> {m.reason}</p>
        ))}
      </section>
    </>
  );
};

const ReportPage = () => {
  const { id } = useParams();
  const [dossier, setDossier] = useState(null);
  const [bench, setBench] = useState(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [slot, setSlot] = useState(null);
  useTitle(`Coach report ${id}`);

  useEffect(() => {
    fetch('./benchmarks.json').then((r) => r.json()).then(setBench).catch((e) => setError(String(e)));
  }, []);

  useAsyncEffect(async () => {
    const cached = localStorage.getItem(DOSSIER_KEY(id));
    const old = cached && JSON.parse(cached);
    if (old && old.v >= 4) { setDossier(old); return undefined; } // older dossiers count Aegis deaths and miss the final score: extract again
    const match = /^\d+$/.test(id)
      ? await db.models.Match.query.get({ matchID: +id })
      : await db.models.Match.query.get({ uuid: id });
    if (!match && old?.v >= 2) { setDossier(old); return undefined; } // the replay is gone, so the old one has to do
    if (!match) { setError('This match is not in your browser yet. Add it from the replay page first.'); return undefined; }
    const buffer = await match.replay.blob.arrayBuffer();
    const worker = new Worker();
    worker.addEventListener('message', ({ data }) => {
      if (data.type === 'progress') setProgress(data.fraction);
      if (data.type === 'error') { setError(data.message); worker.terminate(); }
      if (data.type === 'complete') {
        worker.terminate();
        if (data.dossier.players.length !== 10 || !data.dossier.minutes.length) {
          setError('The coach report only works for normal 5v5 Dota matches. This one looks like a custom or event game, but you can still watch it in the replay viewer.');
          return;
        }
        // shortcut: dossiers live in localStorage (~250 KB each); move to the server with accounts (phase 3)
        try { localStorage.setItem(DOSSIER_KEY(id), JSON.stringify(data.dossier)); } catch { /* storage full: just do not cache */ }
        setDossier(data.dossier);
      }
    });
    worker.postMessage(buffer, [buffer]);
    return undefined;
  }, () => {}, [id]);

  // Pick the player automatically when we have seen their Steam ID before
  const [autoPicked, setAutoPicked] = useState(false);
  useEffect(() => {
    if (!dossier || slot !== null || autoPicked) return;
    setAutoPicked(true); // only once, so "Pick another player" shows the list
    const me = localStorage.getItem(ME_KEY);
    const found = dossier.players.findIndex((p) => p.steamId && p.steamId === me);
    if (found >= 0) setSlot(found);
  }, [dossier, slot]);

  const chosenHero = dossier && slot !== null ? (dossier.players[slot].hero || '').replace('npc_dota_hero_', '') : null;
  const heat = useHeat(chosenHero);
  const report = useMemo(() => (
    dossier && bench && slot !== null && heat !== undefined ? analyze(dossier, bench, slot, heat || null) : null
  ), [dossier, bench, slot, heat]);

  const [username, setUsername] = useAccount();
  const [saved, setSaved] = useState(null);
  const [gaben, setGaben] = useState(null);
  const [gabenState, setGabenState] = useState(null);
  useEffect(() => { setSaved(null); setGaben(null); setGabenState(null); }, [report]);
  const save = async () => {
    let id;
    try { id = (await api.saveReport(report)).id; setSaved({ id }); } catch (e) { setSaved({ error: e.message }); return; }
    // Gaben judges the saved copy, so the opinion also shows on the share link
    setGabenState('loading');
    try { setGaben(await api.askGaben(id)); setGabenState(null); } catch (e) { setGabenState(e.message); }
  };

  const choose = (i) => {
    const p = dossier.players[i];
    if (p.steamId) localStorage.setItem(ME_KEY, p.steamId);
    setSlot(i);
  };

  return (
    <Page>
      <p>
        <Link to={`/matches/${id}`}>← Watch the replay</Link> · <Link to="/">All matches</Link> · <Link to="/progress">My progress</Link>
        {' '}<AccountBar username={username} setUsername={setUsername} />
      </p>
      <h1>Coach report</h1>
      {error && <p style={{ color: C.ember }}>{error}</p>}
      {!error && !dossier && (
        <p>Reading the whole replay in your browser… {Math.round(progress * 100)}% <span className="muted">(about 20 seconds for a 30-minute game)</span></p>
      )}
      {dossier && slot === null && (
        <section>
          <h2>Which player are you?</h2>
          <div className="grid">
            {dossier.players.map((p, i) => (
              <button type="button" className="pick" key={p.slot} onClick={() => choose(i)}>
                <strong>{heroName((p.hero || '').replace('npc_dota_hero_', ''))}</strong> <span className="muted">{p.name} · {p.team}</span>
              </button>
            ))}
          </div>
        </section>
      )}
      {report && (
        <>
          <p className="muted">
            Not you? <button type="button" className="pick" style={{ padding: '2px 8px' }} onClick={() => setSlot(null)}>Pick another player</button>
          </p>
          {username === null && <LoginBox why="Log in to save this report, share it and track your progress" onLogin={setUsername} />}
          {username && (
            <div className="card">
              {!saved && (
                <>
                  <button type="button" className="pick" onClick={save}>Save and ask Gaben</button>
                  <p className="muted" style={{ fontSize: '0.8rem', margin: '6px 0 0' }}>
                    Gaben's answer and the match numbers it reads (no username) are kept to train Dotacampus's own coach model.
                  </p>
                </>
              )}
              {saved?.id && (
                <span>
                  Saved. Share link: <input readOnly value={api.shareUrl(saved.id)} onFocus={(e) => e.target.select()} style={{ width: '60%', background: '#0d0d10', color: '#ffd98a', border: '1px solid #a3a5ae', padding: 4 }} />
                  {' '}<Link to="/progress">See my progress</Link>
                </span>
              )}
              {saved?.error && <span style={{ color: C.ember }}>{saved.error}</span>}
            </div>
          )}
          <Report report={gaben ? { ...report, gaben } : report} gabenState={gabenState} />
        </>
      )}
    </Page>
  );
};

export default ReportPage;
