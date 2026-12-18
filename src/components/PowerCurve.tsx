import type { Hero } from "@/schemas/guide.schema";
import { fill, ui, type Lang } from "@/i18n";

/** Early / mid / late strength (1–5) as a small area chart. */
export function PowerCurve({ curve, lang }: { curve: Hero["curve"]; lang: Lang }) {
  const t = ui(lang);
  const pts = [curve.early, curve.mid, curve.late].map((v, n) => [10 + n * 90, 66 - v * 11] as const);
  const line = `M${pts[0][0]} ${pts[0][1]} C${pts[0][0] + 35} ${pts[0][1]} ${pts[1][0] - 35} ${pts[1][1]} ${pts[1][0]} ${pts[1][1]} S${pts[2][0] - 35} ${pts[2][1]} ${pts[2][0]} ${pts[2][1]}`;
  return (
    <svg viewBox="0 0 200 84" className="w-full" role="img" aria-label={fill(t.curveAria, { e: curve.early, m: curve.mid, l: curve.late })}>
      <defs>
        <linearGradient id="pc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f58220" stopOpacity=".35" />
          <stop offset="1" stopColor="#f58220" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pc-line" x1="0" x2="1">
          <stop offset="0" stopColor="#ffd98a" />
          <stop offset="1" stopColor="#e3402a" />
        </linearGradient>
      </defs>
      {[1, 2, 3, 4, 5].map((v) => (
        <line key={v} x1="10" x2="190" y1={66 - v * 11} y2={66 - v * 11} stroke="#fff" strokeOpacity=".05" />
      ))}
      <path d={`${line} L190 66 L10 66z`} fill="url(#pc-fill)" />
      <path d={line} fill="none" stroke="url(#pc-line)" strokeWidth="2.5" strokeLinecap="round" />
      {pts.map(([x, y], n) => (
        <g key={n}>
          <circle cx={x} cy={y} r="3.5" fill="#0d0d10" stroke="#f2b33d" strokeWidth="2" />
          <text x={x} y="80" textAnchor="middle" fontSize="8" fill="#9b9ba6">
            {[t.early, t.mid, t.late][n]}
          </text>
        </g>
      ))}
    </svg>
  );
}
