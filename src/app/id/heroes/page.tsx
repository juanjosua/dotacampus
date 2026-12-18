import { HeroesView, heroesMetadata } from "@/views/Heroes";

export const metadata = heroesMetadata("id");

export default function Page() {
  return <HeroesView lang="id" />;
}
