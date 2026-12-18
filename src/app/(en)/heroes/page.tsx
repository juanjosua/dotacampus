import { HeroesView, heroesMetadata } from "@/views/Heroes";

export const metadata = heroesMetadata("en");

export default function Page() {
  return <HeroesView lang="en" />;
}
