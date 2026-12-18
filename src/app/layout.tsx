import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL("https://dotacampus.web.id"),
  title: { default: "Dotacampus — learn how to think in Dota 2", template: "%s · Dotacampus" },
  description:
    "Role playbooks, hero guides and animated map scenarios that teach Dota 2 decision-making: what to do in each phase, when, and why.",
  openGraph: { images: "/logo.png", siteName: "Dotacampus" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body className="grain min-h-dvh font-sans">
        <div className="relative z-10 flex min-h-dvh flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
