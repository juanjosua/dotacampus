"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";

type Item = { role: string; name: string; node: React.ReactNode };

/** Role filter kept in ?role= so a filtered list can be shared. */
export function HeroFilter({ items, roles, allLabel, searchLabel }: { items: Item[]; roles: { id: string; label: string }[]; allLabel: string; searchLabel: string }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const active = useSearchParams().get("role") ?? "all";
  const set = (id: string) => router.replace(id === "all" ? "?" : `?role=${id}`, { scroll: false });
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={searchLabel}
          aria-label={searchLabel}
          className="mr-2 w-full rounded-full border border-line bg-white/[0.03] px-4 py-1.5 text-sm text-white placeholder:text-muted focus:border-gold/40 focus:outline-none sm:w-56"
        />
        {[{ id: "all", label: allLabel }, ...roles].map((r) => (
          <button
            key={r.id}
            onClick={() => set(r.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
              r.id === active ? "border-gold/40 bg-gold/10 text-white" : "border-line text-muted hover:text-white"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {items
          .filter((it) => (active === "all" || it.role === active) && it.name.toLowerCase().includes(q.trim().toLowerCase()))
          .map((it, n) => (
            <motion.div key={n + it.role + active} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: n * 0.03 }}>
              {it.node}
            </motion.div>
          ))}
      </motion.div>
    </>
  );
}
