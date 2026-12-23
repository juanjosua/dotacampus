import React, { useEffect, useState } from 'react';

import Link from '../../components/Link.jsx';
import { clock } from '../../../lib/coach/analyze.js';

const C = {
  gold: '#f2b33d', pale: '#ffd98a', flame: '#f58220', ember: '#e3402a', crimson: '#9e1f1f', stone: '#a3a5ae',
};
const MAP = { center: 16384, size: 19134, id: '7.40' };
const ZOOM = 5000; // world units shown around a death
const name = (npc) => npc.replace(/_/g, ' ');
// World to SVG coordinates of the full minimap (y grows downwards in SVG)
const sx = (x) => x - (MAP.center - MAP.size / 2);
const sy = (y) => (MAP.center + MAP.size / 2) - y;

export const TeamplaySection = ({ report }) => {
  const { teamplay: tp, fights, ganks } = report;
  if (!tp) return null; // reports saved before phase 4
  return (
    <section>
      <h2>Fights, ganks and teamplay</h2>
      <div className="grid">
        <div className="card">
          <strong>Teamplay</strong>
          <table>
            <tbody>
              <tr><td>Fights you joined</td><td>{tp.fightsJoined} of {tp.fights}</td></tr>
              <tr><td>Fights you joined and won</td><td>{tp.fightsWon}</td></tr>
              <tr><td>Time with a teammate nearby</td><td>{tp.withAllyPct}%</td></tr>
              <tr><td>Time alone on the enemy half</td><td>{tp.aloneForwardPct}%</td></tr>
              <tr><td>Teammates near you, on average</td><td>{tp.avgAllies}</td></tr>
            </tbody>
          </table>
          <p className="muted" style={{ fontSize: '0.8rem' }}>Fights are found from two or more deaths close together; the replay has no damage log here.</p>
        </div>
        <div className="card">
          <strong>Ganks on you</strong>
          {ganks.ganked.length === 0 ? <p className="muted">None: you were never caught by two or more enemies.</p> : (
            <table>
              <thead><tr><th>Time</th><th>Enemies</th><th>Allies near</th></tr></thead>
              <tbody>
                {ganks.ganked.map((g) => (
                  <tr key={g.t}><td>{clock(g.t)}</td><td>{g.enemies.map(name).join(', ')}</td><td>{g.allies}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className="card">
          <strong>Kills you were part of</strong>
          {ganks.kills.length === 0 ? <p className="muted">You were not close to any enemy death.</p> : (
            <table>
              <thead><tr><th>Time</th><th>Enemy</th><th>Allies with you</th></tr></thead>
              <tbody>
                {ganks.kills.map((k) => (
                  <tr key={`${k.t}${k.victim}`}><td>{clock(k.t)}</td><td>{name(k.victim)}{k.alone ? ' (caught alone)' : ''}</td><td>{k.allies}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <div className="card">
        <strong>Every fight</strong>
        <table>
          <thead><tr><th>Time</th><th>Your team lost</th><th>Enemy lost</th><th>You</th><th>Result</th></tr></thead>
          <tbody>
            {fights.map((f) => (
              <tr key={f.t}>
                <td>{clock(f.t)}</td>
                <td>{f.ours}</td>
                <td>{f.theirs}</td>
                <td style={{ color: f.present ? C.gold : C.ember }}>{f.died ? 'there, died' : f.present ? 'there' : 'missing'}</td>
                <td style={{ color: f.result === 'won' ? C.gold : f.result === 'lost' ? C.ember : C.stone }}>{f.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const DeathClip = ({ clip, report, avoidable, reasons }) => {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = clip.frames.length - 1;
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setFrame((f) => {
      if (f >= last) { setPlaying(false); return f; }
      return f + 1;
    }), 400);
    return () => clearInterval(id);
  }, [playing, last]);

  const me = report.player;
  const edge = (v) => Math.max(0, Math.min(MAP.size - ZOOM, v - ZOOM / 2)); // keep the view inside the map
  const box = [edge(sx(clip.x)), edge(sy(clip.y)), ZOOM, ZOOM];
  const t = clip.from + frame;
  return (
    <div className="card">
      <strong style={{ color: avoidable ? C.ember : C.pale }}>{avoidable ? 'Avoidable death' : 'Death'} at {clock(clip.t)}</strong>
      {reasons.length > 0 && <span className="muted"> · {reasons.join(', ').toLowerCase().replace(/_/g, ' ')}</span>}
      <svg viewBox={box.join(' ')} width="100%" style={{ display: 'block', marginTop: 6, borderRadius: 6 }} role="img" aria-label={`Hero positions before the death at ${clock(clip.t)}`}>
        <image href={`./images/minimap/${MAP.id}.webp`} x="0" y="0" width={MAP.size} height={MAP.size} />
        {clip.wards.map((w) => (
          <circle key={`${w.x}${w.y}`} cx={sx(w.x)} cy={sy(w.y)} r={w.kind === 'obs' ? 1600 : 900} fill="none"
            stroke={w.team === me.team ? C.gold : C.ember} strokeDasharray="60 60" strokeWidth="25" opacity="0.7" />
        ))}
        {clip.frames[frame].map((p, i) => {
          if (!p) return null;
          const h = report.heroes[i];
          const mine = i === me.slot;
          const color = mine ? C.gold : h.team === me.team ? C.pale : C.ember;
          const r = mine ? 230 : 180;
          return (
            <g key={i}>
              <clipPath id={`c${clip.t}-${i}`}><circle cx={sx(p[0])} cy={sy(p[1])} r={r} /></clipPath>
              <image href={`/heroes/${h.hero}.png`} x={sx(p[0]) - r} y={sy(p[1]) - r} width={r * 2} height={r * 2}
                clipPath={`url(#c${clip.t}-${i})`} preserveAspectRatio="xMidYMid slice" />
              <circle cx={sx(p[0])} cy={sy(p[1])} r={r} fill="none" stroke={color} strokeWidth={mine ? 60 : 40} />
            </g>
          );
        })}
        <text x={box[0] + 120} y={box[1] + 330} fill="#fff" fontSize="280" stroke="#000" strokeWidth="20" paintOrder="stroke">{clock(t)}</text>
      </svg>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
        <button type="button" className="pick" onClick={() => { if (frame >= last) setFrame(0); setPlaying(!playing); }}>{playing ? 'Pause' : 'Play'}</button>
        <input type="range" min="0" max={last} value={frame} onChange={(e) => { setPlaying(false); setFrame(+e.target.value); }} style={{ flex: 1, accentColor: C.gold }} />
      </div>
      <div className="muted" style={{ fontSize: '0.8rem', marginTop: 4 }}>
        <span style={{ color: C.gold }}>○</span> you · <span style={{ color: C.pale }}>○</span> allies · <span style={{ color: C.ember }}>○</span> enemies · dashed rings: ward vision
        {report.matchId && <> · <Link to={`/matches/${report.matchId}?t=${clip.from}&p=${me.slot}`}>Watch in the full replay</Link></>}
      </div>
    </div>
  );
};

export const DeathClips = ({ report }) => {
  if (!report.clips?.length) return null;
  const byT = Object.fromEntries(report.deaths.map((d) => [d.t, d]));
  const clips = report.clips.slice().sort((a, b) => (byT[b.t]?.avoidable ? 1 : 0) - (byT[a.t]?.avoidable ? 1 : 0) || a.t - b.t);
  return (
    <section>
      <h2>Replay of every death</h2>
      <p className="muted">The 20 seconds before each death, avoidable ones first. Press play and watch where the enemies came from.</p>
      <div className="grid">
        {clips.map((c) => <DeathClip key={c.t} clip={c} report={report} avoidable={!!byT[c.t]?.avoidable} reasons={byT[c.t]?.reasons || []} />)}
      </div>
    </section>
  );
};

// Pro heat map of one phase with the player's positions (every 10 s) on top, both seen from Radiant
const HeatMap = ({ cells, samples, label, pct, pros }) => {
  const G = 32; const cell = MAP.size / G;
  const max = Math.max(1, ...cells);
  return (
    <div className="card">
      <strong>{label}</strong> {pct !== null && <span className="muted">· {pct}% of your time on pro spots{pros != null && ` (pros: ${pros}%)`}</span>}
      <svg viewBox={`0 0 ${MAP.size} ${MAP.size}`} width="100%" style={{ display: 'block', marginTop: 6 }} role="img" aria-label={`Pro positions and yours, ${label}`}>
        <image href={`./images/minimap/${MAP.id}.webp`} x="0" y="0" width={MAP.size} height={MAP.size} opacity="0.6" />
        {cells.map((v, i) => (v >= 3 ? (
          <rect key={i} x={(i % G) * cell} y={(G - 1 - Math.floor(i / G)) * cell} width={cell} height={cell}
            fill={C.flame} opacity={Math.min(0.8, 0.15 + (v / max) * 0.7)} />
        ) : null))}
        {samples.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r="160" fill={C.pale} stroke="#000" strokeWidth="30" />)}
      </svg>
    </div>
  );
};

export const MovementSection = ({ report, heat }) => {
  if (!report.movement) {
    return heat === false ? null : (
      <section><h2>Your movement against pros</h2><p className="muted">Not enough recent pro games on this hero yet to compare movement.</p></section>
    );
  }
  if (!heat) return null;
  const labels = ['0–10 min', '10–20 min', '20–30 min', '30+ min'];
  return (
    <section>
      <h2>Your movement against pros</h2>
      <p className="muted">
        Orange: where pros and top-ranked players on this hero spend their time ({report.movement.games} recent games). Dots: where you were, every 10 seconds.
        Both are shown from Radiant's side. Pros roam too, so their own share also falls as the game goes on.
      </p>
      <div className="grid">
        {report.movement.phases.map((ph, i) => (ph.samples.length ? (
          <HeatMap key={labels[i]} label={labels[i]} cells={heat.phases[i]} samples={ph.samples} pct={ph.pct} pros={heat.pros?.[i]} />
        ) : null))}
      </div>
    </section>
  );
};

export const GabenSection = ({ gaben, state }) => {
  if (!gaben && !state) return null;
  return (
    <section>
      <h2>The judge's opinion</h2>
      {!gaben && state === 'loading' && <p className="muted">Gaben is reading your game…</p>}
      {!gaben && state && state !== 'loading' && <p style={{ color: C.ember }}>{state}</p>}
      {gaben && (
        <>
          <div className="card" style={{ borderColor: C.gold }}>
            <strong style={{ color: C.gold }}>Gaben</strong>
            {gaben.source === 'template' && <span className="muted"> · short version from the report (the AI coach was not available)</span>}
            <p style={{ fontSize: '1.05rem' }}>{gaben.verdict}</p>
            {gaben.strengths.length > 0 && (
              <p><span style={{ color: C.gold }}>Keep doing:</span> {gaben.strengths.join(' ')}</p>
            )}
            <p><span style={{ color: C.ember }}>Next game:</span> {gaben.focus}</p>
          </div>
          <h3 style={{ color: C.pale }}>Your drills</h3>
          <div className="grid">
            {gaben.drills.map((d) => (
              <div className="card" key={d.name}>
                <strong>{d.name}</strong> <span className="muted">· {d.minutes ? `${d.minutes} min practice` : 'during your games'}</span>
                <p style={{ margin: '6px 0' }}>{d.how}</p>
                <p className="muted" style={{ margin: 0 }}>Measure: {d.measure}</p>
              </div>
            ))}
          </div>
          {gaben.source === 'gaben' && <p className="muted" style={{ fontSize: '0.8rem' }}>Written by an AI from the numbers in this report; every number it uses is checked against them.</p>}
        </>
      )}
    </section>
  );
};
