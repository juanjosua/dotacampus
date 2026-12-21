"use client";
import { useState, type ReactNode } from "react";
import type { TimelinePhase } from "@/schemas/guide.schema";
import type { UIStrings } from "@/i18n";
import { fill } from "@/i18n/fill";

/** [gold earned, level, last hits, games] at a minute mark */
export type Mark = [number, number, number, number];
export type MarkSet = { all: Mark; won: Mark | null; lost: Mark | null };
export type PhaseData = { min: number; mark: MarkSet | null; items: ReactNode; text?: TimelinePhase };
type State = "won" | "all" | "lost";
type T = Pick<UIStrings, "tlState" | "tlAhead" | "tlEven" | "tlBehind" | "tlPhases" | "tlAt" | "tlGold" | "tlLvl" | "tlLh" | "tlFew" | "tlGoal" | "tlLoop" | "tlAvoid" | "tlIfAhead" | "tlIfBehind" | "tlItems" | "tlHeat" | "tlNoText">;

const gold = (g: number) => (g >= 1000 ? `${(g / 1000).toFixed(1)}k` : String(g));

export function TimelineView({ phases, heat, t }: { phases: PhaseData[]; heat: ReactNode; t: T }) {
  const [state, setState] = useState<State>("all");
  const states: [State, string, string][] = [
    ["won", t.tlAhead, "bg-gold"],
    ["all", t.tlEven, "bg-stone"],
    ["lost", t.tlBehind, "bg-ember"],
  ];
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white/[0.02] px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-[.14em] text-muted">{t.tlState}</span>
        <div className="flex max-w-full flex-wrap gap-1 rounded-2xl border border-line p-1 sm:rounded-full" role="radiogroup" aria-label={t.tlState}>
          {states.map(([k, label, dot]) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={state === k}
              onClick={() => setState(k)}
              className={`flex items-center gap-1.5 rounded-full px-2 py-1 text-sm transition sm:gap-2 sm:px-3 ${state === k ? "bg-white/10 text-white" : "text-muted hover:text-white"}`}
            >
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <ol className="relative space-y-6 border-l border-line pl-6 md:ml-24 md:pl-8">
        {phases.map((p, i) => {
          const few = !!p.mark && !p.mark[state];
          const m = p.mark ? (p.mark[state] ?? p.mark.all) : null;
          const tx = p.text;
          return (
            <li key={i} className="relative">
              <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-ink bg-gold md:-left-[39px]" />
              <div className="mb-2 md:absolute md:-left-[8.5rem] md:top-5 md:mb-0 md:w-24 md:text-right">
                <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-display text-xs font-semibold text-gold">{t.tlPhases[i]}</span>
                {m && (
                  <span className="mt-1.5 block text-[11px] text-muted">
                    {gold(m[0])} · {fill(t.tlLvl, { n: m[1] })}
                  </span>
                )}
              </div>
              <div className="card grid gap-6 p-5 md:grid-cols-[230px_1fr]">
                <div className="space-y-3">
                  {i === 0 && heat && (
                    <figure>
                      {heat}
                      <figcaption className="mt-1.5 text-[11px] text-muted">{t.tlHeat}</figcaption>
                    </figure>
                  )}
                  {m && (
                    <div className="rounded-xl border border-line px-3 py-2.5 text-sm">
                      <div className="text-xs text-muted">{fill(t.tlAt, { m: p.min })}</div>
                      <div className="mt-1 font-display font-semibold">{fill(t.tlGold, { g: m[0].toLocaleString("en-US") })}</div>
                      <div className="text-white/70">
                        {fill(t.tlLvl, { n: m[1] })} · {fill(t.tlLh, { n: m[2] })}
                      </div>
                      {few && <div className="mt-1 text-[11px] text-muted">{t.tlFew}</div>}
                    </div>
                  )}
                  {p.items && (
                    <div>
                      <div className="mb-2 text-xs text-muted">{t.tlItems}</div>
                      {p.items}
                    </div>
                  )}
                </div>
                <div>
                  {tx ? (
                    <>
                      <h3 className="font-display text-2xl font-semibold">{tx.title}</h3>
                      <p className="mt-3 text-white/80">
                        <span className="font-semibold text-gold">{t.tlGoal}: </span>
                        {tx.goal}
                      </p>
                      <p className="mt-4 rounded-xl border border-gold/20 bg-gold/[0.05] px-4 py-3 text-sm leading-relaxed text-white/85">
                        <span className="font-semibold text-gold">{t.tlLoop}: </span>
                        {tx.loop}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/75">
                        {tx.tips.map((tip) => (
                          <li key={tip} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                      {state !== "all" && (
                        <p className={`mt-4 rounded-xl border px-4 py-3 text-sm ${state === "won" ? "border-gold/30 bg-gold/[0.06]" : "border-flame/30 bg-flame/[0.06]"}`}>
                          <span className={`font-semibold ${state === "won" ? "text-gold" : "text-flame"}`}>{state === "won" ? t.tlIfAhead : t.tlIfBehind}: </span>
                          {state === "won" ? tx.ahead : tx.behind}
                        </p>
                      )}
                      <p className="mt-4 rounded-xl border border-ember/30 bg-ember/[0.06] px-4 py-3 text-sm text-white/80">
                        <span className="font-semibold text-ember">{t.tlAvoid}: </span>
                        {tx.avoid}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-muted">{t.tlNoText}</p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
