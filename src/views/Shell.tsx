import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ui, type Lang } from "@/i18n";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const siteMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL("https://dotacampus.web.id"),
  title: { default: ui(lang).siteTitle, template: "%s · Dotacampus" },
  description: ui(lang).siteDesc,
  openGraph: { images: "/logo.png", siteName: "Dotacampus", locale: lang === "id" ? "id_ID" : "en_US" },
});

/** Root html for one language; each language has its own root layout so <html lang> is right. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${grotesk.variable}`}>
      <body className="grain min-h-dvh font-sans">
        <div className="relative z-10 flex min-h-dvh flex-col">
          <SiteHeader lang={lang} />
          <main className="flex-1">{children}</main>
          <SiteFooter lang={lang} />
        </div>
      </body>
    </html>
  );
}
