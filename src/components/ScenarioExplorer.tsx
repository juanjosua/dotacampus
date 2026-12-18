"use client";

import { useState } from "react";
import type { Scenario } from "@/schemas/guide.schema";
import { TacticalBoard } from "./TacticalBoard";
import type { UIStrings } from "@/i18n";

/** Scenario list + one animated board. Badges are rendered on the server and passed in. */
export function ScenarioExplorer({ scenarios, badges, t }: { scenarios: Scenario[]; badges: React.ReactNode[]; t: UIStrings }) {
  const [i, setI] = useState(0);
  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {scenarios.map((s, n) => (
          <button
            key={s.id}
            onClick={() => setI(n)}
            className={`shrink-0 rounded-2xl border px-4 py-3 text-left text-sm transition ${
              n === i ? "border-gold/40 bg-gold/[0.07] text-white" : "border-line bg-white/[0.02] text-muted hover:text-white"
            }`}
          >
            <span className="block font-medium">{s.title}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">{badges[i]}</div>
      <TacticalBoard key={scenarios[i].id} scenario={scenarios[i]} t={t} />
    </div>
  );
}
