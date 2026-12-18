import { HeroView, heroParams, heroMetadata } from "@/views/Hero";

type P = { params: Promise<{ hero: string }> };

export const dynamicParams = false;
export const generateStaticParams = heroParams;
export const generateMetadata = async ({ params }: P) => heroMetadata("id", (await params).hero);

export default async function Page({ params }: P) {
  return <HeroView lang="id" id={(await params).hero} />;
}
