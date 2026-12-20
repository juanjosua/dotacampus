// Win chance from the pro model of scripts/opendota/winmodel.py: boosted trees on net worth and XP lead,
// towers and barracks lost, and who holds the Aegis, all from one team's view.

export function walk(model, x) {
  let s = 0;
  for (const t of model.trees) {
    let i = t.n.length ? 0 : -1;
    while (i >= 0) {
      const [f, thr, left, right, missingLeft = 1] = t.n[i];
      // missing value: 1 goes left, 0 goes right (LightGBM's default direction), 2 counts as 0
      const v = Number.isNaN(x[f]) && missingLeft === 2 ? 0 : x[f];
      if (Number.isNaN(v)) i = missingLeft ? left : right;
      else i = v <= thr ? left : right;
    }
    s += t.l[-i - 1];
  }
  return 1 / (1 + Math.exp(-s));
}

// Features at minute m for `team`, in the order of model.features
export function features(dossier, team, m, teamSum) {
  const t = m * 60;
  const other = team === 'radiant' ? 'dire' : 'radiant';
  const lost = (who, kind) => (dossier.buildings || []).filter((b) => b.team === who && b.kind === kind && b.died !== null && b.died <= t).length;
  const aegis = (who) => dossier.items.some((it) => it.item === 'aegis' && it.t > t - 300 && it.t <= t && dossier.players[it.p].team === who);
  return [
    m,
    (teamSum(m, team, 0) - teamSum(m, other, 0)) / 1000,
    (teamSum(m, team, 2) - teamSum(m, other, 2)) / 1000,
    lost(team, 'tower'), lost(other, 'tower'), lost(team, 'rax'), lost(other, 'rax'),
    aegis(team) ? 1 : 0, aegis(other) ? 1 : 0,
  ];
}

export default function winCurve(dossier, team, model) {
  const teamSum = (m, side, field) => dossier.minutes[m].reduce((s, row, i) => (dossier.players[i].team === side ? s + row[field] : s), 0);
  return dossier.minutes.map((_, m) => Math.round(walk(model, features(dossier, team, m, teamSum)) * 100));
}
