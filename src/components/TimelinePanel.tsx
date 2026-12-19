import timeline from "@/data/timeline.json";
import type { TimelinePhase } from "@/schemas/guide.schema";
import { fill, type UIStrings } from "@/i18n";
import { MAP_H, MAP_W } from "@/lib/map";
import { MapBase, VIEWBOX } from "./MapBase";
import { getBuild, Icon } from "./BuildPanel";
import { TimelineView, type MarkSet, type PhaseData } from "./TimelineView";

type Data = { matches: number; patch: string; at: Record<string, MarkSet>; heat: [number, number, number][] };
const ALL = timeline as unknown as Record<string, Record<string, Data>>;
const MARKS = [10, 20, 30, 40];
const FROM = [0, 10, 20, 30];

/** Laning heat map from pro games (scripts/opendota/timeline.py), Dire games turned to Radiant's side. */
function Heat({ cells }: { cells: Data["heat"] }) {
  return (
    <svg viewBox={VIEWBOX} className="aspect-[100/94.55] w-full overflow-hidden rounded-xl border border-line" role="img" aria-hidden>
      <defs>
        <filter id="tl-blur" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>
      <MapBase hide={["camps", "objectives", "runes"]} />
      <rect width={MAP_W} height={MAP_H} fill="#0d0d10" opacity=".25" />
      <g filter="url(#tl-blur)">
        {cells.map(([x, y, w], i) => (
          <circle key={i} cx={x} cy={y} r="1.3" fill={w > 55 ? "#ffd98a" : "#f58220"} opacity={0.25 + (0.6 * w) / 100} />
        ))}
      </g>
    </svg>
  );
}

/** Four stretches of a game: pro gold/level/last-hit marks, items finished in each stretch, laning heat map and the written plan. */
export function TimelinePanel({ hero, pos, name, text, t }: { hero: string; pos: number; name: string; text?: TimelinePhase[]; t: UIStrings }) {
  const all = ALL[hero];
  const d = all && (all[pos] || Object.values(all).sort((a, b) => b.matches - a.matches)[0]);
  const shownPos = d ? Number(Object.keys(all).find((k) => all[k] === d)) : pos;
  if (!d && !text) return null;
  const b = getBuild(hero, shownPos);
  const items = b ? [...b.core, ...b.later].filter((it): it is typeof it & { min: number } => it.min !== undefined) : [];
  const phases: PhaseData[] = MARKS.map((min, i) => {
    const done = items.filter((it) => it.min >= FROM[i] && (i === 3 || it.min < MARKS[i]));
    return {
      min,
      mark: d?.at[min] ?? null,
      text: text?.[i],
      items: done.length ? (
        <ul className="flex flex-wrap gap-2">
          {done.map((it) => (
            <li key={it.key} className="flex flex-col items-center gap-0.5">
              <Icon kind="items" t={it} size={28} />
              <span className="text-[10px] text-muted">{fill(t.buildMin, { m: it.min })}</span>
            </li>
          ))}
        </ul>
      ) : null,
    };
  });
  return (
    <section className="mt-16">
      <span className="eyebrow">{t.tlEyebrow}</span>
      <h2 className="mb-2 mt-2 font-display text-3xl font-semibold">{fill(t.tlTitle, { name })}</h2>
      {d && <p className="mb-6 max-w-2xl text-sm text-muted">{fill(t.tlSource, { n: d.matches, pos: shownPos, patch: d.patch })}</p>}
      <TimelineView phases={phases} heat={d?.heat.length ? <Heat cells={d.heat} /> : null} t={t} />
    </section>
  );
}
