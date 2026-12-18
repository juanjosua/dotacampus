"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Scenario, Token } from "@/schemas/guide.schema";
import { POI, pt } from "@/lib/map";

const TEAM = { ally: "#34d399", enemy: "#fb7185", neutral: "#f5b941" } as const;

/** Tokens visible at each step: each step upserts by id on top of the previous one. */
function frames(s: Scenario): Token[][] {
  let cur = new Map<string, Token>();
  return s.steps.map((st) => {
    cur = new Map(cur);
    st.remove.forEach((id) => cur.delete(id));
    st.tokens.forEach((t) => cur.set(t.id, t));
    return [...cur.values()];
  });
}

export function TacticalBoard({ scenario, compact = false, autoplay = false }: { scenario: Scenario; compact?: boolean; autoplay?: boolean }) {
  const all = useMemo(() => frames(scenario), [scenario]);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(autoplay);
  const reduce = useReducedMotion();
  const last = scenario.steps.length - 1;
  const step = scenario.steps[i];

  useEffect(() => setI(0), [scenario.id]);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n >= last ? 0 : n + 1)), i >= last ? 5200 : 3800);
    return () => clearTimeout(t);
  }, [playing, i, last]);

  const go = (n: number) => {
    setPlaying(false);
    setI(Math.max(0, Math.min(last, n)));
  };

  return (
    <div
      className={compact ? "flex flex-col gap-4" : "grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start"}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
      aria-label={`${scenario.title}. Use left and right arrow keys to step through.`}
    >
      <Board tokens={all[i]} step={step} stepKey={i} reduce={!!reduce} />

      <div className="flex flex-col gap-4">
        {!compact && (
          <div className="rounded-2xl border border-line bg-white/[0.02] p-4 text-sm text-muted">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-widest text-gold">Situation</span>
            {scenario.situation}
          </div>
        )}

        <div className="min-h-32">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <p className="mb-1 text-xs font-medium text-muted">
                Step {i + 1} of {last + 1}
              </p>
              <h4 className="font-display text-lg font-semibold">{step.title}</h4>
              <p className="mt-1.5 leading-relaxed text-white/75">{step.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => go(i - 1)} disabled={i === 0} className="btn-ghost" aria-label="Previous step">
            ←
          </button>
          <div className="flex flex-1 items-center gap-1.5">
            {scenario.steps.map((s, n) => (
              <button
                key={n}
                onClick={() => go(n)}
                aria-label={`Step ${n + 1}: ${s.title}`}
                className={`h-1.5 flex-1 rounded-full transition-colors ${n <= i ? "bg-gradient-to-r from-gold to-ember" : "bg-white/10 hover:bg-white/20"}`}
              />
            ))}
          </div>
          <button onClick={() => setPlaying((p) => !p)} className="btn-ghost" aria-label={playing ? "Pause" : "Play"}>
            {playing ? "❚❚" : "▶"}
          </button>
          <button onClick={() => go(i + 1)} disabled={i === last} className="btn-ghost" aria-label="Next step">
            →
          </button>
        </div>

        {!compact && (
          <AnimatePresence>
            {i === last && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/10 to-ember/5 p-4 text-sm leading-relaxed"
              >
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-widest text-gold">Takeaway</span>
                {scenario.takeaway}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

function Board({ tokens, step, stepKey, reduce }: { tokens: Token[]; step: Scenario["steps"][number]; stepKey: number; reduce: boolean }) {
  const uid = useId().replace(/:/g, "");
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 70, damping: 16 };
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-[#0d0f13] shadow-2xl shadow-black/40">
      <svg viewBox="0 0 100 100" className="block aspect-square w-full" role="img" aria-label="Schematic Dota 2 map">
        <defs>
          {(["ally", "enemy", "neutral"] as const).map((k) => (
            <marker key={k} id={`${uid}-head-${k}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={TEAM[k]} />
            </marker>
          ))}
        </defs>
        <MapBase uid={uid} />

        {step.focus && (
          <g transform={`translate(${pt(step.focus).join(" ")})`}>
            <circle r="5" fill="none" stroke="#f5b941" strokeWidth="0.5" className="pulse-ring" />
            <circle r="5" fill="none" stroke="#f5b941" strokeWidth="0.3" opacity=".5" />
          </g>
        )}

        {step.arrows.map((a, n) => {
          const [x1, y1] = pt(a.from);
          const [x2, y2] = pt(a.to);
          // gentle curve: control point pushed sideways from the midpoint
          const mx = (x1 + x2) / 2 + (y2 - y1) * 0.15;
          const my = (y1 + y2) / 2 - (x2 - x1) * 0.15;
          return (
            <motion.path
              key={`${stepKey}-${n}`}
              d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`}
              fill="none"
              stroke={TEAM[a.tone]}
              strokeWidth="0.8"
              strokeLinecap="round"
              strokeDasharray={a.dashed ? "1.6 1.4" : undefined}
              markerEnd={`url(#${uid}-head-${a.tone})`}
              // first paint (and server HTML) shows step 1 arrows fully drawn
              initial={stepKey === 0 ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.95 }}
              transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.25 + n * 0.15, ease: "easeInOut" }}
            />
          );
        })}

        <AnimatePresence initial={false}>
          {tokens.map((t) => {
            const [x, y] = pt(t.at);
            return (
              <motion.g
                key={t.id}
                initial={{ x, y, opacity: 0, scale: 0.4 }}
                animate={{ x, y, opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={spring}
              >
                <TokenShape t={t} uid={uid} />
              </motion.g>
            );
          })}
        </AnimatePresence>
      </svg>
      <Legend />
    </div>
  );
}

function TokenShape({ t, uid }: { t: Token; uid: string }) {
  if (t.kind === "allyCreeps" || t.kind === "enemyCreeps") {
    const c = t.kind === "allyCreeps" ? TEAM.ally : TEAM.enemy;
    return (
      <g fill={c} opacity=".85">
        {[[-1.6, -0.8], [1.6, -0.8], [0, 1.2], [-0.2, -2.4]].map(([dx, dy], n) => (
          <rect key={n} x={dx - 0.7} y={dy - 0.7} width="1.4" height="1.4" rx=".3" transform={`rotate(45 ${dx} ${dy})`} />
        ))}
      </g>
    );
  }
  if (t.kind === "ward" || t.kind === "sentry") {
    const c = t.kind === "ward" ? "#f5b941" : "#60a5fa";
    return (
      <g>
        <circle r="10" fill={c} opacity=".07" stroke={c} strokeOpacity=".25" strokeWidth=".2" strokeDasharray="1 1" />
        <path d="M-2 0 Q0 -1.8 2 0 Q0 1.8 -2 0z" fill={c} />
        <circle r=".6" fill="#0d0f13" />
      </g>
    );
  }
  if (t.kind === "smoke") {
    return <circle r="6" fill="#a78bfa" opacity=".22" style={{ filter: "blur(0.6px)" }} />;
  }
  const c = t.kind === "ally" ? TEAM.ally : TEAM.enemy;
  return (
    <g>
      <circle r="4.2" fill={c} opacity=".18" />
      <circle r="3.3" fill="#0d0f13" stroke={c} strokeWidth=".55" />
      {t.hero ? (
        <>
          <clipPath id={`${uid}-c-${t.id}`}>
            <circle r="2.9" />
          </clipPath>
          <image
            href={`/heroes/${t.hero}.png`}
            x="-5.2"
            y="-2.95"
            width="10.4"
            height="5.9"
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${uid}-c-${t.id})`}
          />
        </>
      ) : (
        <text textAnchor="middle" dominantBaseline="central" fontSize="3" fontWeight="700" fill={c} fontFamily="var(--font-grotesk)">
          {t.label}
        </text>
      )}
    </g>
  );
}

const Tower = ({ at, side }: { at: string; side: "rad" | "dire" }) => {
  const [x, y] = POI[at];
  return <rect x={x - 1} y={y - 1} width="2" height="2" rx=".4" transform={`rotate(45 ${x} ${y})`} fill={side === "rad" ? "#1f8f68" : "#b2475a"} />;
};

function MapBase({ uid }: { uid: string }) {
  const towers = Object.keys(POI).filter((k) => /T\d$/.test(k));
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-sides`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#34d399" stopOpacity=".10" />
          <stop offset=".48" stopColor="#34d399" stopOpacity="0" />
          <stop offset=".52" stopColor="#fb7185" stopOpacity="0" />
          <stop offset="1" stopColor="#fb7185" stopOpacity=".10" />
        </linearGradient>
        <pattern id={`${uid}-grid`} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M5 0H0V5" fill="none" stroke="#fff" strokeOpacity=".035" strokeWidth=".15" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#${uid}-sides)`} />
      <rect width="100" height="100" fill={`url(#${uid}-grid)`} />
      {/* river */}
      <path d="M0 16 C30 32 66 70 84 100" fill="none" stroke="#2b5d8a" strokeOpacity=".45" strokeWidth="7" strokeLinecap="round" />
      <path d="M0 16 C30 32 66 70 84 100" fill="none" stroke="#5aa2d6" strokeOpacity=".25" strokeWidth=".4" strokeDasharray="2 2" />
      {/* lanes */}
      <g fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 80 L8 12 Q8 8 12 8 L80 10" />
        <path d="M20 90 L88 92 Q92 92 92 88 L90 20" />
        <path d="M21 79 L79 21" />
      </g>
      {/* bases */}
      <circle cx="13" cy="87" r="11" fill="#34d399" opacity=".08" />
      <circle cx="87" cy="13" r="11" fill="#fb7185" opacity=".08" />
      <path d="M13 83.5 L16.5 87 L13 90.5 L9.5 87z" fill="#34d399" opacity=".8" />
      <path d="M87 9.5 L90.5 13 L87 16.5 L83.5 13z" fill="#fb7185" opacity=".8" />
      {towers.map((k) => (
        <Tower key={k} at={k} side={k.startsWith("rad") ? "rad" : "dire"} />
      ))}
      {/* objectives */}
      {(["roshTop", "roshBot"] as const).map((k) => (
        <g key={k} transform={`translate(${POI[k].join(" ")})`}>
          <circle r="2.6" fill="#0d0f13" stroke="#f5b941" strokeOpacity=".6" strokeWidth=".35" />
          <text textAnchor="middle" dominantBaseline="central" fontSize="2.2" fill="#f5b941" fontWeight="700">R</text>
        </g>
      ))}
      {(["tormentorSE", "tormentorNW"] as const).map((k) => (
        <g key={k} transform={`translate(${POI[k].join(" ")})`}>
          <path d="M0 -2.4 L2.4 0 L0 2.4 L-2.4 0z" fill="#0d0f13" stroke="#c084fc" strokeOpacity=".7" strokeWidth=".35" />
          <circle r=".7" fill="#c084fc" />
        </g>
      ))}
      {(["lotusTop", "lotusBot"] as const).map((k) => (
        <circle key={k} cx={POI[k][0]} cy={POI[k][1]} r="1.3" fill="#f472b6" opacity=".55" />
      ))}
      {(["runeTop", "runeBot"] as const).map((k) => (
        <circle key={k} cx={POI[k][0]} cy={POI[k][1]} r="1.1" fill="none" stroke="#7dd3fc" strokeWidth=".4" />
      ))}
    </g>
  );
}

function Legend() {
  const items: [string, string][] = [
    ["#34d399", "Your team (Radiant)"],
    ["#fb7185", "Enemy (Dire)"],
    ["#f5b941", "Roshan / ward"],
    ["#c084fc", "Tormentor"],
    ["#7dd3fc", "Rune"],
  ];
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line px-3 py-2 text-[10px] text-muted">
      {items.map(([c, l]) => (
        <span key={l} className="inline-flex items-center gap-1">
          <span className="size-1.5 rounded-full" style={{ background: c }} />
          {l}
        </span>
      ))}
    </div>
  );
}
