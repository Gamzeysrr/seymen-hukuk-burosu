import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteAsset } from "@/data/site";

export const metadata: Metadata = {
  title: { default: "Seymen Hukuk Bürosu", template: "%s | Seymen Hukuk Bürosu" },
  description: "Seymen Hukuk Bürosu. Hukukta güven, yaklaşımda denge.",
  openGraph: { title: "Seymen Hukuk Bürosu", description: "Hukukta güven, yaklaşımda denge.", siteName: "Seymen Hukuk Bürosu", locale: "tr_TR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body style={{ "--office-image": `url("${siteAsset("/images/office-reference.webp")}")`, "--colonnade-image": `url("${siteAsset("/images/colonnade-interior.webp")}")`, "--founders-image": `url("${siteAsset("/images/founders-courthouse-bg.webp")}")`, "--justice-image": `url("${siteAsset("/images/lady-justice.webp")}")` } as React.CSSProperties}><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
