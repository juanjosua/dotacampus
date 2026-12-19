import { existsSync } from "node:fs";
import builds from "@/data/builds.json";
import { fill, type UIStrings } from "@/i18n";

export type Thing = { key: string; name: string };
export type Timed = Thing & { min?: number };
export type Build = {
  pos: number;
  matches: number;
  patch: string;
  /** "pro" = OpenDota tournament games; "pub" = OpenDota public-game item popularity (items only); absent = dota2protracker 7000+ MMR games */
  source?: "pro" | "pub";
  start: Thing[];
  skills: Thing[];
  core: Timed[];
  later: Timed[];
  talents: [number, string][];
  best: [string, number][];
  worst: [string, number][];
};

const ALL = builds as unknown as Record<string, Record<string, Build>>;
/** The build for the guide's position, else the hero's most-played one. */
export function getBuild(hero: string, pos?: number): Build | undefined {
  const all = ALL[hero];
  if (!all) return undefined;
  return (pos && all[pos]) || Object.values(all).sort((a, b) => b.matches - a.matches)[0];
}


export function Icon({ kind, t, size = 40 }: { kind: "items" | "abilities"; t: Thing; size?: number }) {
  const w = kind === "items" ? Math.round(size * 1.36) : size;
  // icons are downloaded by scripts/sync-icons.py; a brand-new item may not have one yet
  if (!existsSync(`public/${kind}/${t.key}.png`))
    return (
      <span title={t.name} className="grid place-items-center rounded-md border border-white/10 bg-white/5 px-1 text-center text-[9px] leading-tight text-white/70" style={{ width: w, height: size }}>
        {t.name}
      </span>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/${kind}/${t.key}.png`}
      alt={t.name}
      title={t.name}
      width={w}
      height={size}
      loading="lazy"
      className="rounded-md border border-white/10 bg-white/5 object-cover"
      style={{ width: w, height: size }}
    />
  );
}

/** Most-played build for the hero's role at high MMR: start, skills 1-10, items with timings, talents. */
export function BuildPanel({ hero, pos, t }: { hero: string; pos: number; t: UIStrings }) {
  const b = getBuild(hero, pos);
  if (!b) return null;
  const order = [...new Set(b.skills.map((s) => s.key))];
  const title = b.source === "pro" ? t.buildTitlePro : b.source === "pub" ? t.buildTitlePub : t.buildTitle;
  const source = b.source === "pro" ? t.buildSourcePro : b.source === "pub" ? t.buildSourcePub : t.buildSource;
  return (
    <section className="mt-16">
      <span className="eyebrow">{t.buildEyebrow}</span>
      <h2 className="mb-2 mt-2 font-display text-3xl font-semibold">{title}</h2>
      <p className="mb-6 max-w-2xl text-sm text-muted">{fill(source, { n: b.matches.toLocaleString("en-US"), pos: b.pos, patch: b.patch })}</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-gold">{t.buildStart}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {b.start.map((s, i) => (
              <Icon key={i} kind="items" t={s} size={34} />
            ))}
          </div>
          {b.skills.length > 0 && (<>
          <h3 className="mt-7 text-sm font-semibold text-gold">{t.buildSkills}</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="border-separate border-spacing-1 text-center text-xs">
              <thead>
                <tr>
                  <th />
                  {b.skills.map((_, i) => (
                    <th key={i} className="w-7 font-medium text-muted">
                      {i + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {order.map((k) => {
                  const ab = b.skills.find((s) => s.key === k)!;
                  return (
                    <tr key={k}>
                      <td className="pr-1">
                        <Icon kind="abilities" t={ab} size={28} />
                      </td>
                      {b.skills.map((s, i) => (
                        <td key={i} className={`h-7 w-7 rounded ${s.key === k ? "bg-gold/80 font-semibold text-ink" : "bg-white/[0.04]"}`}>
                          {s.key === k ? i + 1 : ""}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </>)}
        </div>
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-gold">{t.buildCore}</h3>
          <ol className="mt-4 flex flex-wrap items-start gap-3">
            {b.core.map((s, i) => (
              <li key={i} className="flex flex-col items-center gap-1">
                <Icon kind="items" t={s} />
                {s.min !== undefined && <span className="text-xs text-muted">{fill(t.buildMin, { m: s.min })}</span>}
              </li>
            ))}
          </ol>
          {b.later.length > 0 && (
            <>
              <h3 className="mt-7 text-sm font-semibold text-gold">{t.buildLater}</h3>
              <ul className="mt-4 flex flex-wrap items-start gap-3">
                {b.later.map((s, i) => (
                  <li key={i} className="flex flex-col items-center gap-1">
                    <Icon kind="items" t={s} size={34} />
                    {s.min !== undefined && <span className="text-xs text-muted">{fill(t.buildMin, { m: s.min })}</span>}
                  </li>
                ))}
              </ul>
            </>
          )}
          {b.talents.length > 0 && (
            <>
              <h3 className="mt-7 text-sm font-semibold text-gold">{t.buildTalents}</h3>
              <ul className="mt-3 space-y-1.5 text-sm">
                {b.talents.map(([lvl, name]) => (
                  <li key={lvl} className="grid grid-cols-[2.5rem_1fr] gap-2">
                    <span className="font-display font-semibold text-flame">{lvl}</span>
                    <span className="text-white/80">{name}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
