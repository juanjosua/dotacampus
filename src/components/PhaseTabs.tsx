"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Role } from "@/schemas/guide.schema";
import type { UIStrings } from "@/i18n";

const WINDOW = { laning: "0–10 min", mid: "10–25 min", late: "25+ min" } as const;

export function PhaseTabs({ phases, t }: { phases: Role["phases"]; t: UIStrings }) {
  const LABEL = { laning: t.phaseLaning, mid: t.phaseMid, late: t.phaseLate };
  const [active, setActive] = useState(phases[0].id);
  const phase = phases.find((p) => p.id === active)!;
  return (
    <div>
      <div className="inline-flex rounded-full border border-line bg-white/[0.03] p-1" role="tablist">
        {phases.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={p.id === active}
            onClick={() => setActive(p.id)}
            className="relative rounded-full px-4 py-2 text-sm transition-colors"
          >
            {p.id === active && (
              <motion.span layoutId="phase-pill" className="absolute inset-0 rounded-full bg-white/[0.09]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className={`relative ${p.id === active ? "text-white" : "text-muted"}`}>
              {LABEL[p.id]} <span className="hidden text-xs text-muted sm:inline">· {WINDOW[p.id]}</span>
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="mt-6 grid gap-4 md:grid-cols-3"
        >
          <List title={t.goals} tone="text-sun" mark="◆" items={phase.goals} />
          <List title={t.doThis} tone="text-gold" mark="✓" items={phase.doThis} />
          <List title={t.avoid} tone="text-ember" mark="✕" items={phase.avoid} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function List({ title, items, tone, mark }: { title: string; items: string[]; tone: string; mark: string }) {
  return (
    <div className="card p-5">
      <h4 className={`mb-3 text-sm font-semibold ${tone}`}>{title}</h4>
      <ul className="space-y-3 text-sm leading-relaxed text-white/80">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5">
            <span className={`mt-0.5 text-[10px] ${tone}`}>{mark}</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
