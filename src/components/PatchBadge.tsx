import type { PatchMeta } from "@/schemas/guide.schema";
import { CURRENT_PATCH } from "@/config/patch";
import { statusOf } from "@/lib/content";

const styles = {
  current: "border-gold/35 bg-gold/10 text-gold",
  outdated: "border-ember/40 bg-ember/10 text-ember",
  evergreen: "border-stone/30 bg-stone/10 text-stone",
};

export function PatchBadge({ meta, showDate = false }: { meta: PatchMeta; showDate?: boolean }) {
  const s = statusOf(meta);
  const label =
    s === "current" ? `Patch ${meta.patch}` : s === "evergreen" ? "Evergreen" : `Updated for ${meta.patch} — review pending for ${CURRENT_PATCH}`;
  const tip =
    s === "evergreen" ? "A core idea that rarely changes between patches." : meta.patchNotesSummary ?? `Last updated ${meta.lastUpdated}`;
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span title={tip} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[s]}`}>
        <span className="size-1.5 rounded-full bg-current" />
        {label}
      </span>
      {showDate && <span className="text-xs text-muted">Updated {meta.lastUpdated}</span>}
    </span>
  );
}
