import { Shell, siteMetadata } from "@/views/Shell";

export const metadata = siteMetadata("id");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="id">{children}</Shell>;
}
