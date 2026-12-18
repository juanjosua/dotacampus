import { HeroView, heroParams, heroMetadata } from "@/views/Hero";

type P = { params: Promise<{ hero: string }> };

export const dynamicParams = false;
export const generateStaticParams = heroParams;
export const generateMetadata = async ({ params }: P) => heroMetadata("en", (await params).hero);

export default async function Page({ params }: P) {
  return <HeroView lang="en" id={(await params).hero} />;
}
