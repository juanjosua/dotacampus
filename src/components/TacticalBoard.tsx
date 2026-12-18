"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Scenario, Token } from "@/schemas/guide.schema";
import { pt } from "@/lib/map";
import { MapBase } from "./MapBase";
import { fill } from "@/i18n/fill";
import type { UIStrings } from "@/i18n";

const TEAM = { ally: "#ffd98a", enemy: "#e3402a", neutral: "#f58220" } as const;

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

export function TacticalBoard({ scenario, t, compact = false, autoplay = false }: { scenario: Scenario; t: UIStrings; compact?: boolean; autoplay?: boolean }) {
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
      aria-label={fill(t.boardAria, { title: scenario.title })}
    >
      <Board tokens={all[i]} step={step} stepKey={i} reduce={!!reduce} t={t} />

      <div className="flex flex-col gap-4">
        {!compact && (
          <div className="rounded-2xl border border-line bg-white/[0.02] p-4 text-sm text-muted">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-widest text-gold">{t.situation}</span>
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
                {fill(t.stepOf, { i: i + 1, n: last + 1 })}
              </p>
              <h4 className="font-display text-lg font-semibold">{step.title}</h4>
              <p className="mt-1.5 leading-relaxed text-white/75">{step.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => go(i - 1)} disabled={i === 0} className="btn-ghost" aria-label={t.prev}>
            ←
          </button>
          <div className="flex flex-1 items-center gap-1.5">
            {scenario.steps.map((s, n) => (
              <button
                key={n}
                onClick={() => go(n)}
                aria-label={fill(t.stepAria, { i: n + 1, title: s.title })}
                className={`h-1.5 flex-1 rounded-full transition-colors ${n <= i ? "bg-gradient-to-r from-gold to-ember" : "bg-white/10 hover:bg-white/20"}`}
              />
            ))}
          </div>
          <button onClick={() => setPlaying((p) => !p)} className="btn-ghost" aria-label={playing ? t.pause : t.play}>
            {playing ? "❚❚" : "▶"}
          </button>
          <button onClick={() => go(i + 1)} disabled={i === last} className="btn-ghost" aria-label={t.next}>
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
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-widest text-gold">{t.takeaway}</span>
                {scenario.takeaway}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

function Board({ tokens, step, stepKey, reduce, t }: { tokens: Token[]; step: Scenario["steps"][number]; stepKey: number; reduce: boolean; t: UIStrings }) {
  const uid = useId().replace(/:/g, "");
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 70, damping: 16 };
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-[#121114] shadow-2xl shadow-black/40">
      <svg viewBox="0 0 100 100" className="block aspect-square w-full" role="img" aria-label={t.mapAria}>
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
            <circle r="5" fill="none" stroke="#f58220" strokeWidth="0.5" className="pulse-ring" />
            <circle r="5" fill="none" stroke="#f58220" strokeWidth="0.3" opacity=".5" />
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
      <Legend t={t} />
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
    const c = t.kind === "ward" ? "#fff1d6" : "#a3a5ae";
    return (
      <g>
        <circle r="10" fill={c} opacity=".07" stroke={c} strokeOpacity=".25" strokeWidth=".2" strokeDasharray="1 1" />
        <path d="M-2 0 Q0 -1.8 2 0 Q0 1.8 -2 0z" fill={c} />
        <circle r=".6" fill="#121114" />
      </g>
    );
  }
  if (t.kind === "smoke") {
    return <circle r="6" fill="#9e1f1f" opacity=".35" style={{ filter: "blur(0.6px)" }} />;
  }
  const c = t.kind === "ally" ? TEAM.ally : TEAM.enemy;
  return (
    <g>
      <circle r="4.2" fill={c} opacity=".18" />
      <circle r="3.3" fill="#121114" stroke={c} strokeWidth=".55" />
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

function Legend({ t }: { t: UIStrings }) {
  const items: [string, string][] = [
    ["#ffd98a", t.legendAlly],
    ["#e3402a", t.legendEnemy],
    ["#f58220", t.legendRosh],
    ["#fff1d6", t.legendWard],
    ["#a3a5ae", t.legendTormentor],
    ["#6fa8dc", t.legendCamp],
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
