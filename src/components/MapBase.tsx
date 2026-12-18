import { CAMPS, LANES, POI, RIVER, SPOTS, STREAMS, TOWERS, type Camp, type SpotKind } from "@/lib/map";

export const SIDE = { rad: "#f2b33d", dire: "#e3402a" } as const;
export const WATER = "#6fa8dc";

/** Minimap-style camp icon: triangle, +1 bar medium, +2 bars large, inner triangle ancient. River camps are blue. */
export function CampIcon({ c, s = 1 }: { c: Camp; s?: number }) {
  const col = c.evolves ? WATER : SIDE[c.side];
  return (
    <g transform={`scale(${s})`}>
      <path d="M0 -1.5 L1.4 0.9 L-1.4 0.9z" fill={c.tier === "ancient" ? "#121114" : col} stroke={col} strokeWidth=".35" strokeLinejoin="round" />
      {c.tier === "ancient" && <path d="M0 -0.4 L0.6 0.5 L-0.6 0.5z" fill={col} />}
      {(c.tier === "medium" || c.tier === "large") && <rect x="-1.3" y="1.3" width="2.6" height=".45" rx=".2" fill={col} />}
      {c.tier === "large" && <rect x="-1.3" y="2.05" width="2.6" height=".45" rx=".2" fill={col} />}
    </g>
  );
}

export const SPOT_COLOR: Record<SpotKind, string> = {
  power: "#fff1d6",
  bounty: "#ffd98a",
  roshan: "#f58220",
  tormentor: "#a3a5ae",
  lotus: "#f08ca8",
  shrine: "#8fd3c8",
  gate: "#b9a3ff",
  outpost: "#d9d4cc",
};

export function SpotIcon({ kind, s = 1 }: { kind: SpotKind; s?: number }) {
  const c = SPOT_COLOR[kind];
  const body = {
    power: <circle r="1.1" fill="none" stroke={c} strokeWidth=".45" />,
    bounty: <circle r="1" fill={c} stroke="#121114" strokeWidth=".3" />,
    roshan: (
      <>
        <circle r="2.4" fill="#121114" stroke={c} strokeOpacity=".8" strokeWidth=".35" />
        <text textAnchor="middle" dominantBaseline="central" fontSize="2.1" fill={c} fontWeight="700">R</text>
      </>
    ),
    tormentor: (
      <>
        <path d="M0 -2.2 L2.2 0 L0 2.2 L-2.2 0z" fill="#121114" stroke={c} strokeOpacity=".85" strokeWidth=".35" />
        <circle r=".65" fill={c} />
      </>
    ),
    lotus: <path d="M0 -1.4 Q0.9 -0.2 0 1 Q-0.9 -0.2 0 -1.4z M-1.4 0.2 Q-0.2 0 0 1 Q-1 1.1 -1.4 0.2z M1.4 0.2 Q0.2 0 0 1 Q1 1.1 1.4 0.2z" fill={c} />,
    shrine: (
      <>
        <circle r="1.3" fill="none" stroke={c} strokeWidth=".35" />
        <circle r=".5" fill={c} />
      </>
    ),
    gate: <path d="M-1.2 1.2 V-0.1 A1.2 1.2 0 0 1 1.2 -0.1 V1.2" fill="none" stroke={c} strokeWidth=".5" strokeLinecap="round" />,
    outpost: <path d="M-0.6 1.3 V-1.3 L1.2 -0.7 L-0.6 -0.1" fill="none" stroke={c} strokeWidth=".4" strokeLinejoin="round" />,
  }[kind];
  return <g transform={`scale(${s})`}>{body}</g>;
}

/**
 * The 7.42 map. `full` draws everything at readable size (map page); the scenario boards draw
 * camps and small landmarks faint so the play stays in front. `when` dims the Roshan pit and
 * Tormentor spot that are not active at that time of day.
 */
export const GROUP: Record<SpotKind, Layer> = {
  power: "runes", bounty: "runes", lotus: "runes", shrine: "runes",
  roshan: "objectives", tormentor: "objectives", gate: "objectives", outpost: "objectives",
};
export type Layer = "camps" | "objectives" | "runes";

export function MapBase({ uid, full = false, when, hide = [] }: { uid: string; full?: boolean; when?: "day" | "night"; hide?: Layer[] }) {
  const faint = full ? 1 : 0.55;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-sides`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f2b33d" stopOpacity=".10" />
          <stop offset=".48" stopColor="#f2b33d" stopOpacity="0" />
          <stop offset=".52" stopColor="#9e1f1f" stopOpacity="0" />
          <stop offset="1" stopColor="#9e1f1f" stopOpacity=".22" />
        </linearGradient>
        <pattern id={`${uid}-grid`} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M5 0H0V5" fill="none" stroke="#fff" strokeOpacity=".035" strokeWidth=".15" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#${uid}-sides)`} />
      <rect width="100" height="100" fill={`url(#${uid}-grid)`} />
      {/* water */}
      <path d={RIVER} fill="none" stroke="#25343c" strokeWidth="6" strokeLinecap="round" />
      {STREAMS.map((d) => (
        <path key={d} d={d} fill="none" stroke="#25343c" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      <path d={RIVER} fill="none" stroke={WATER} strokeOpacity=".25" strokeWidth=".35" strokeDasharray="2 2" />
      {/* bases */}
      <path d="M3 66 H17 L29 78 V95 H3z" fill="#f2b33d" opacity=".07" />
      <path d="M62 5 H95 V34 H86 L72 22 H62z" fill="#9e1f1f" opacity=".16" />
      {/* lanes */}
      <g fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {LANES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {/* ancients */}
      <path d={`M${POI.radAncient[0]} ${POI.radAncient[1] - 3} l3 3 l-3 3 l-3 -3z`} fill="#f2b33d" opacity=".9" />
      <path d={`M${POI.direAncient[0]} ${POI.direAncient[1] - 3} l3 3 l-3 3 l-3 -3z`} fill="#e3402a" opacity=".9" />
      {TOWERS.map((k) => {
        const [x, y] = POI[k];
        return <rect key={k} x={x - 0.9} y={y - 0.9} width="1.8" height="1.8" rx=".4" transform={`rotate(45 ${x} ${y})`} fill={k.startsWith("rad") ? "#c9952f" : "#a3271f"} />;
      })}
      <g opacity={faint} display={hide.includes("camps") ? "none" : undefined}>
        {CAMPS.map((c, n) => (
          <g key={n} transform={`translate(${c.at.join(" ")})`}>
            <CampIcon c={c} s={full ? 0.9 : 0.7} />
          </g>
        ))}
      </g>
      {SPOTS.filter((s) => !hide.includes(GROUP[s.kind])).map((s) => {
        const big = s.kind === "roshan" || s.kind === "tormentor";
        const off = when && s.when && s.when !== when;
        return (
          <g key={s.at} transform={`translate(${POI[s.at].join(" ")})`} opacity={off ? 0.25 : big ? 1 : faint}>
            <SpotIcon kind={s.kind} s={big ? 1 : full ? 1.1 : 0.85} />
          </g>
        );
      })}
    </g>
  );
}
