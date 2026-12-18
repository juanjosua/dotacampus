import type { PatchMeta } from "@/schemas/guide.schema";
import { CURRENT_PATCH } from "@/config/patch";
import { statusOf } from "@/lib/content";
import { fill, ui, type Lang } from "@/i18n";

const styles = {
  current: "border-gold/35 bg-gold/10 text-gold",
  outdated: "border-ember/40 bg-ember/10 text-ember",
  evergreen: "border-stone/30 bg-stone/10 text-stone",
};

export function PatchBadge({ meta, lang, showDate = false }: { meta: PatchMeta; lang: Lang; showDate?: boolean }) {
  const t = ui(lang);
  const s = statusOf(meta);
  const label =
    s === "current" ? fill(t.badgeCurrent, { patch: meta.patch }) : s === "evergreen" ? t.badgeEvergreen : fill(t.badgeOutdated, { old: meta.patch, cur: CURRENT_PATCH });
  const tip = s === "evergreen" ? t.tipEvergreen : (meta.patchNotesSummary ?? fill(t.tipUpdated, { date: meta.lastUpdated }));
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span title={tip} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[s]}`}>
        <span className="size-1.5 rounded-full bg-current" />
        {label}
      </span>
      {showDate && <span className="text-xs text-muted">{fill(t.updated, { date: meta.lastUpdated })}</span>}
    </span>
  );
}
