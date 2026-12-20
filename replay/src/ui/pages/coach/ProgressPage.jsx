import React, { useEffect, useMemo, useState } from 'react';

import Link from '../../components/Link.jsx';
import { C, DeathMap, Grade, Page, heroName } from '../ReportPage.jsx';
import { AccountBar, LoginBox, useAccount } from './Account.jsx';
import * as api from '../../../lib/coach/api.js';
import { RULES, clock, letter } from '../../../lib/coach/analyze.js';
import { useTitle } from '../../hooks/index.js';

const AREAS = [
  ['farm', 'Farming', C.gold], ['xp', 'Experience', C.pale], ['survival', 'Survival', C.ember],
  ['fight', 'Fighting', C.flame], ['items', 'Items', C.stone], ['vision', 'Vision', C.crimson],
];
const TAG_LABEL = {
  DEATH_NO_VISION: 'Died alone without vision', DEATH_ALONE: 'Died alone on the enemy half', CS_BEHIND: 'Few last hits in lane',
  XP_BEHIND: 'Low XP at 10 minutes', LATE_CORE_ITEM: 'Core item late', FEW_WARDS: 'Few observer wards',
  LOW_KP: 'Missed team fights', MISSED_DETECTION: 'No detection against invisible heroes',
};
const date = (s) => new Date(s * 1000).toLocaleDateString();

// One line per area score across saved games, oldest on the left
const Trend = ({ games }) => {
  const W = 600; const H = 160;
  if (games.length < 2) return <p className="muted">Save at least two reports to see a trend.</p>;
  const x = (i) => (i / (games.length - 1)) * W;
  const y = (v) => H - (v / 100) * H;
  return (
    <div className="card">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Area scores over your saved games">
        {[35, 50, 65, 80].map((g) => <line key={g} x1="0" x2={W} y1={y(g)} y2={y(g)} stroke="#ffffff" opacity="0.08" />)}
        {AREAS.map(([key, , color]) => {
          const pts = games.map((g, i) => [i, g.report.areas.find((a) => a.key === key)?.score]).filter(([, v]) => v != null);
          if (pts.length < 2) return null;
          return <path key={key} d={pts.map(([i, v], n) => `${n ? 'L' : 'M'}${x(i)},${y(v)}`).join('')} fill="none" stroke={color} strokeWidth="2" />;
        })}
      </svg>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.85rem' }}>
        {AREAS.map(([key, label, color]) => <span key={key}><span style={{ color }}>━</span> {label}</span>)}
      </div>
    </div>
  );
};

const ProgressPage = () => {
  useTitle('My progress');
  const [username, setUsername] = useAccount();
  const [reports, setReports] = useState(null);
  const [goals, setGoals] = useState([]);
  const [goalText, setGoalText] = useState('');
  const [goalArea, setGoalArea] = useState('');
  const [error, setError] = useState(null);

  const load = () => {
    api.myReports().then((d) => setReports(d.reports)).catch((e) => setError(e.message));
    api.goals().then((d) => setGoals(d.goals)).catch(() => {});
  };
  useEffect(() => { if (username) load(); }, [username]);

  const games = useMemo(() => (reports || []).slice().reverse(), [reports]); // oldest first
  const recurring = useMemo(() => {
    const byTag = {};
    for (const g of games) {
      for (const tag of new Set(g.report.mistakes.map((m) => m.tag))) {
        byTag[tag] = byTag[tag] || { tag, games: 0, times: 0, rule: null };
        byTag[tag].games += 1;
        byTag[tag].times += g.report.mistakes.filter((m) => m.tag === tag).length;
        if (g.report.biggest?.tag === tag) byTag[tag].rule = g.report.rule;
      }
    }
    return Object.values(byTag).sort((a, b) => b.games - a.games || b.times - a.times);
  }, [games]);
  const deaths = useMemo(() => games.flatMap((g) => g.report.deaths.map((d) => ({ ...d, game: g }))), [games]);

  const add = async (e) => {
    e.preventDefault();
    try { await api.addGoal(goalText, goalArea || undefined); setGoalText(''); load(); } catch (err) { setError(err.message); }
  };
  const remove = async (id) => { await api.deleteReport(id).catch(() => {}); load(); };
  const removeGoal = async (id) => { await api.deleteGoal(id).catch(() => {}); load(); };

  const areaScores = (key) => games.map((g) => g.report.areas.find((a) => a.key === key)?.score).filter((v) => v != null);

  return (
    <Page>
      <p><Link to="/">All matches</Link> {' '}<AccountBar username={username} setUsername={setUsername} /></p>
      <h1>My progress</h1>
      {username === null && <LoginBox why="Log in to see your saved reports and progress" onLogin={setUsername} />}
      {error && <p style={{ color: C.ember }}>{error}</p>}
      {username && reports && reports.length === 0 && (
        <p>No saved reports yet. Open a match, click <strong>Coach report</strong>, then <strong>Save to my reports</strong>.</p>
      )}
      {username && reports && reports.length > 0 && (
        <>
          <section>
            <h2>Goals</h2>
            {goals.map((g) => {
              const scores = g.area ? areaScores(g.area).slice(-5) : [];
              return (
                <div className="card" key={g.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
                  <span>
                    <strong>{g.text}</strong>
                    {g.area && (
                      <span className="muted">
                        {' '}· {AREAS.find((a) => a[0] === g.area)?.[1]} in your last {scores.length} games: {scores.map((s, i) => <span key={i}> <Grade letter={letter(s)} /></span>)}
                      </span>
                    )}
                  </span>
                  <button type="button" className="pick" onClick={() => removeGoal(g.id)}>Done</button>
                </div>
              );
            })}
            <form onSubmit={add} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input
                value={goalText}
                onChange={(e) => setGoalText(e.target.value)}
                placeholder={recurring[0]?.rule || 'e.g. 50 last hits by 10:00'}
                maxLength={200}
                required
                style={{ flex: 1, minWidth: 240, padding: 6, background: '#0d0d10', color: '#fff', border: '1px solid #a3a5ae', borderRadius: 6 }}
              />
              <select value={goalArea} onChange={(e) => setGoalArea(e.target.value)} style={{ background: '#0d0d10', color: '#fff', border: '1px solid #a3a5ae', borderRadius: 6 }}>
                <option value="">No area</option>
                {AREAS.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
              <button type="submit" className="pick">Add goal</button>
            </form>
          </section>

          <section>
            <h2>Trend by area</h2>
            <Trend games={games} />
          </section>

          <section>
            <h2>Recurring mistakes</h2>
            {recurring.length === 0 && <p className="muted">No mistakes found in your saved games.</p>}
            <table>
              <thead><tr><th>Mistake</th><th>Games</th><th>Times</th><th>Rule</th></tr></thead>
              <tbody>
                {recurring.map((r) => (
                  <tr key={r.tag}>
                    <td>{TAG_LABEL[r.tag] || r.tag}</td>
                    <td>{r.games} of {games.length}</td>
                    <td>{r.times}</td>
                    <td className="muted">{r.rule || RULES[r.tag] || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>Death file</h2>
            <div className="grid">
              <DeathMap deaths={deaths} wards={[]} />
              <div>
                <table>
                  <thead><tr><th>Game</th><th>Time</th><th>Why</th></tr></thead>
                  <tbody>
                    {deaths.filter((d) => d.avoidable).map((d) => (
                      <tr key={`${d.game.id}${d.t}`}>
                        <td><Link to={`/r/${d.game.id}`}>{heroName(d.game.report.player.hero)}</Link> <span className="muted">{date(d.game.created)}</span></td>
                        <td>{clock(d.t)}</td>
                        <td className="muted">{d.reasons.join(', ').toLowerCase().replace(/_/g, ' ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="muted">{deaths.length} deaths in {games.length} games, {deaths.filter((d) => d.avoidable).length} avoidable.</p>
              </div>
            </div>
          </section>

          <section>
            <h2>Saved reports</h2>
            <table>
              <thead><tr><th>Saved</th><th>Hero</th><th>Grade</th><th>Result</th><th /></tr></thead>
              <tbody>
                {reports.map((g) => (
                  <tr key={g.id}>
                    <td>{date(g.created)}</td>
                    <td><Link to={`/r/${g.id}`}>{heroName(g.report.player.hero)}</Link></td>
                    <td><Grade letter={g.report.grade.letter} /> <span className="muted">{g.report.grade.score}</span></td>
                    <td className="muted">{g.report.player.won === null ? '' : g.report.player.won ? 'won' : 'lost'}</td>
                    <td><button type="button" className="pick" style={{ padding: '2px 8px' }} onClick={() => remove(g.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </Page>
  );
};

export default ProgressPage;
