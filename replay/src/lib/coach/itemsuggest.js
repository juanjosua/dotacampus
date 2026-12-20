// Situational items from the pro model of scripts/opendota/itemmodel.py: how likely a pro on this hero is to
// buy each item against this enemy lineup with these allies in a game this long, and which enemies push it up.

export default function suggestItems(model, hero, enemies, allies, minutes) {
  const H = new Map(model.heroes.map((h, i) => [h, i]));
  const me = H.get(hero);
  if (me === undefined) return [];
  return Object.entries(model.items).map(([key, m]) => {
    let z = m.b + m.own[me] + m.min10 * (minutes / 10);
    const pushes = [];
    for (const e of enemies) {
      const i = H.get(e);
      if (i === undefined) continue;
      z += m.enemy[i];
      if (m.enemy[i] > 0.3) pushes.push([e, m.enemy[i]]);
    }
    for (const a of allies) if (H.has(a)) z += m.ally[H.get(a)];
    return { key, p: 1 / (1 + Math.exp(-z)), because: pushes.sort((a, b) => b[1] - a[1]).slice(0, 2).map(([e]) => e) };
  }).sort((a, b) => b.p - a.p);
}
