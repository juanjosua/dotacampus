import { RoleView, roleParams, roleMetadata } from "@/views/Role";

type P = { params: Promise<{ role: string }> };

export const dynamicParams = false;
export const generateStaticParams = roleParams;
export const generateMetadata = async ({ params }: P) => roleMetadata("id", (await params).role);

export default async function Page({ params }: P) {
  return <RoleView lang="id" id={(await params).role} />;
}
