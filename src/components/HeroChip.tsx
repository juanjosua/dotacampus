import Link from "next/link";
import Image from "next/image";
import { getHero, heroInfo } from "@/lib/content";

/** Small hero tag; links only when we have a guide for that hero. */
export function HeroChip({ id }: { id: string }) {
  const name = heroInfo(id).name;
  const inner = (
    <>
      <span className="relative size-6 overflow-hidden rounded-full bg-white/5">
        {getHero(id) && <Image src={`/heroes/${id}.png`} alt="" fill sizes="24px" className="object-cover" />}
      </span>
      {name}
    </>
  );
  const cls = "inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] py-0.5 pl-0.5 pr-3 text-sm";
  return getHero(id) ? (
    <Link href={`/heroes/${id}/`} className={`${cls} hover:border-white/20`}>
      {inner}
    </Link>
  ) : (
    <span className={cls}>{inner}</span>
  );
}
