import { CURRENT_PATCH, CURRENT_PATCH_DATE } from "@/config/patch";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-muted sm:flex-row sm:justify-between">
        <p>Dotacampus · guides checked against patch {CURRENT_PATCH} ({CURRENT_PATCH_DATE}). Maps are schematic, not to scale.</p>
        <p>Dota 2 is a trademark of Valve Corporation. Not affiliated with Valve. Hero data via OpenDota.</p>
      </div>
    </footer>
  );
}
