import Link from "next/link";
import Image from "next/image";
import { getRole, heroInfo } from "@/lib/content";
import type { Hero } from "@/schemas/guide.schema";

export function HeroCard({ hero }: { hero: Hero }) {
  const info = heroInfo(hero.id);
  const role = getRole(hero.role)!;
  return (
    <Link href={`/heroes/${hero.id}/`} className="group card relative block overflow-hidden p-0 transition hover:-translate-y-0.5 hover:border-white/15">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image src={`/heroes/${hero.id}.png`} alt="" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[11px] font-medium backdrop-blur">Pos {role.pos}</span>
      </div>
      <div className="relative -mt-6 px-4 pb-4">
        <h3 className="font-display text-lg font-semibold">{info.name}</h3>
        <p className="text-xs text-muted">
          {role.name} · {hero.difficulty}
        </p>
      </div>
    </Link>
  );
}
