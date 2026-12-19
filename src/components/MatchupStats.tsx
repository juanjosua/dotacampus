import Link from "next/link";
import Image from "next/image";
import data from "@/data/matchups.json";
import known from "@/data/heroes.json";
import { getHero, heroInfo } from "@/lib/content";
import { fill, href, type Lang, type UIStrings } from "@/i18n";

type Pairs = Record<string, [number, number]>;
const ALL = data as unknown as { patch: string; games: number; rank: string; heroes: Record<string, { vs: Pairs; with: Pairs }> };
const SHOW = 6;

type Row = { id: string; n: number; delta: number };
/** Pairs ranked by how far the pair's win rate sits from the hero's own; small samples are left out. */
function ranked(pairs: Pairs, base: number, best: boolean): Row[] {
  const total = Object.values(pairs).reduce((s, [n]) => s + n, 0);
  // a pair needs about 1 game in 150 of the hero's pairs, and never fewer than 150 games
  const min = Math.max(150, total / 150);
  return Object.entries(pairs)
    .filter(([id, [n]]) => n >= min && id in known)
    .map(([id, [n, w]]) => ({ id, n, delta: w / n - base }))
    .sort((a, b) => (best ? b.delta - a.delta : a.delta - b.delta))
    .slice(0, SHOW)
    .filter((r) => (best ? r.delta > 0 : r.delta < 0));
}

function Pill({ r, lang }: { r: Row; lang: Lang }) {
  const name = heroInfo(r.id).name;
  const pct = (r.delta * 100).toFixed(1);
  const inner = (
    <>
      <span className="relative size-7 shrink-0 overflow-hidden rounded-full bg-white/5">
        <Image src={`/heroes/${r.id}.png`} alt="" fill sizes="28px" className="object-cover" />
      </span>
      <span className="min-w-0 flex-1 truncate">{name}</span>
      <span className={`font-display font-semibold tabular-nums ${r.delta > 0 ? "text-gold" : "text-ember"}`}>
        {r.delta > 0 ? "+" : ""}
        {pct}
      </span>
      <span className="w-14 text-right text-xs tabular-nums text-muted">{r.n.toLocaleString("en-US")}</span>
    </>
  );
  const cls = "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm";
  return getHero(r.id) ? (
    <Link href={href(lang, `/heroes/${r.id}/`)} className={`${cls} hover:bg-white/[0.05]`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/** Win-rate matchups from Divine+ public games: best and worst enemies, best team-mates. */
export function MatchupStats({ hero, lang, t }: { hero: string; lang: Lang; t: UIStrings }) {
  const m = ALL.heroes[hero];
  if (!m) return null;
  const [n, w] = Object.values(m.vs).reduce(([a, b], [x, y]) => [a + x, b + y], [0, 0]);
  if (n < 5 * 2000) return null;
  const base = w / n;
  const cols = [
    [t.mStatsBest, ranked(m.vs, base, true), "text-gold"],
    [t.mStatsWorst, ranked(m.vs, base, false), "text-ember"],
    [t.mStatsWith, ranked(m.with, base, true), "text-flame"],
  ] as const;
  return (
    <div className="mt-8">
      <h3 className="font-display text-xl font-semibold">{t.mStatsTitle}</h3>
      <p className="mt-1 max-w-3xl text-sm text-muted">
        {fill(t.mStatsSource, { n: Math.round(n / 5).toLocaleString("en-US"), wr: (base * 100).toFixed(1), patch: ALL.patch })}
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {cols.map(([title, rows, tone]) => (
          <div key={title} className="card p-4">
            <h4 className={`px-2 text-sm font-semibold ${tone}`}>{title}</h4>
            <div className="mt-1 flex justify-end gap-2.5 px-2 text-[11px] text-muted">
              <span>{t.mStatsDelta}</span>
              <span className="w-14 text-right">{t.mStatsGames}</span>
            </div>
            <div className="mt-1">
              {rows.map((r) => (
                <Pill key={r.id} r={r} lang={lang} />
              ))}
              {rows.length === 0 && <p className="px-2 py-2 text-sm text-muted">{t.mStatsNone}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
