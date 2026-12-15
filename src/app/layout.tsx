import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "Seymen Hukuk Bürosu", template: "%s | Seymen Hukuk Bürosu" },
  description: "Seymen Hukuk Bürosu. Hukukta güven, yaklaşımda denge.",
  openGraph: { title: "Seymen Hukuk Bürosu", description: "Hukukta güven, yaklaşımda denge.", siteName: "Seymen Hukuk Bürosu", locale: "tr_TR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
