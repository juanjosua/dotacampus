"use client";

import { useId, useState } from "react";
import { CAMPS, POI, SPOTS, type Camp, type Tier } from "@/lib/map";
import { fill } from "@/i18n/fill";
import type { UIStrings } from "@/i18n";
import { CampIcon, GROUP, MapBase, SIDE, SpotIcon, WATER, type Layer } from "./MapBase";

type Pick = { camp: Camp } | { spot: (typeof SPOTS)[number] };

const tierName = (t: UIStrings, tier: Tier) =>
  ({ small: t.tierSmall, medium: t.tierMedium, large: t.tierLarge, ancient: t.tierAncient })[tier];

function describe(t: UIStrings, p: Pick) {
  if ("camp" in p) {
    const c = p.camp;
    return {
      title: fill(t.campTitle, { tier: tierName(t, c.tier) }),
      side: c.side,
      text: c.evolves ? fill(t.campRiver, { tier: tierName(t, c.evolves).toLowerCase() }) : t.campDry,
    };
  }
  const s = p.spot;
  const k = s.kind === "roshan" || s.kind === "tormentor" ? (`info_${s.kind}_${s.when ?? "day"}` as const) : (`info_${s.kind}` as const);
  return { title: t[`spot_${s.kind}`], side: s.side, text: t[k] };
}

export function MapExplorer({ t }: { t: UIStrings }) {
  const uid = useId().replace(/:/g, "");
  const [when, setWhen] = useState<"day" | "night">("day");
  const [hide, setHide] = useState<Layer[]>([]);
  const [pick, setPick] = useState<Pick | null>(null);
  const info = pick && describe(t, pick);
  const sel = pick && ("camp" in pick ? pick.camp.at : POI[pick.spot.at]);

  const hit = (key: string, at: [number, number], p: Pick, label: string) => (
    <circle
      key={key}
      cx={at[0]}
      cy={at[1]}
      r="2.6"
      fill="transparent"
      className="cursor-pointer outline-none"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={() => setPick(p)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setPick(p))}
    />
  );

  const chip = (on: boolean, label: string, onClick: () => void) => (
    <button
      key={label}
      onClick={onClick}
      aria-pressed={on}
      className={`rounded-full border px-3 py-1 text-xs transition ${on ? "border-gold/40 bg-gold/10 text-white" : "border-line text-muted hover:text-white"}`}
    >
      {label}
    </button>
  );
  const layers: [Layer, string][] = [
    ["camps", t.layerCamps],
    ["objectives", t.layerObjectives],
    ["runes", t.layerRunes],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
      <div className="overflow-hidden rounded-3xl border border-line bg-[#121114] shadow-2xl shadow-black/40">
        <svg viewBox="0 0 100 100" className="block aspect-square w-full" role="img" aria-label={t.mapAria}>
          <MapBase uid={uid} full when={when} hide={hide} />
          {sel && <circle cx={sel[0]} cy={sel[1]} r="3.4" fill="none" stroke="#ffd98a" strokeWidth=".4" className="pulse-ring" />}
          {!hide.includes("camps") &&
            CAMPS.map((c, n) => hit(`c${n}`, c.at, { camp: c }, describe(t, { camp: c }).title))}
          {SPOTS.filter((s) => !hide.includes(GROUP[s.kind])).map((s) => hit(s.at, POI[s.at], { spot: s }, t[`spot_${s.kind}`]))}
        </svg>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-2 inline-flex rounded-full border border-line p-0.5 text-xs">
            {(["day", "night"] as const).map((w) => (
              <button
                key={w}
                onClick={() => setWhen(w)}
                aria-pressed={when === w}
                className={`rounded-full px-3 py-1 transition ${when === w ? "bg-gradient-to-r from-gold to-flame font-semibold text-ink" : "text-muted hover:text-white"}`}
              >
                {w === "day" ? `☀ ${t.day}` : `☾ ${t.night}`}
              </button>
            ))}
          </div>
          {layers.map(([l, label]) =>
            chip(!hide.includes(l), label, () => setHide((h) => (h.includes(l) ? h.filter((x) => x !== l) : [...h, l]))),
          )}
        </div>
        <p className="text-xs text-muted">{t.dayNightHint}</p>

        <div className="min-h-36 rounded-2xl border border-line bg-white/[0.02] p-4" aria-live="polite">
          {info ? (
            <>
              <h3 className="font-display text-lg font-semibold">{info.title}</h3>
              {info.side && (
                <p className="mt-0.5 text-xs font-medium" style={{ color: SIDE[info.side] }}>
                  {info.side === "rad" ? t.sideRad : t.sideDire}
                </p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-white/75">{info.text}</p>
            </>
          ) : (
            <p className="text-sm text-muted">{t.tapHint}</p>
          )}
        </div>

        <div className="rounded-2xl border border-line p-4 text-xs text-muted">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {(["small", "medium", "large", "ancient"] as const).map((tier) => (
              <span key={tier} className="inline-flex items-center gap-2">
                <svg viewBox="-2 -2 4 5" className="h-5 w-4">
                  <CampIcon c={{ at: [0, 0], side: "rad", tier }} />
                </svg>
                {fill(t.campTitle, { tier: tierName(t, tier) })}
              </span>
            ))}
            <span className="col-span-2 inline-flex items-center gap-2">
              <span className="size-2 rounded-full" style={{ background: SIDE.rad }} /> {t.sideRad}
              <span className="ml-2 size-2 rounded-full" style={{ background: SIDE.dire }} /> {t.sideDire}
              <span className="ml-2 size-2 rounded-full" style={{ background: WATER }} /> {t.riverCamp}
            </span>
            {(["power", "bounty", "roshan", "tormentor", "lotus", "shrine", "gate", "outpost"] as const).map((k) => (
              <span key={k} className="inline-flex items-center gap-2">
                <svg viewBox="-2.6 -2.6 5.2 5.2" className="size-4">
                  <SpotIcon kind={k} />
                </svg>
                {t[`spot_${k}`]}
              </span>
            ))}
          </div>
          <p className="mt-3 leading-relaxed">{t.campCount}</p>
        </div>
      </div>
    </div>
  );
}
