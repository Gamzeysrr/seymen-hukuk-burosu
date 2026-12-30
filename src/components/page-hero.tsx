import Image from "next/image";
import type { ReactNode } from "react";
import { siteAsset } from "@/data/site";

export function PageHero({ eyebrow, title, copy, children, compact = false, position = "center" }: { eyebrow: string; title: ReactNode; copy?: string; children?: ReactNode; compact?: boolean; position?: string }) {
  return <section className={`hero ${compact ? "page-hero" : ""}`}>
    <Image className="hero-image" src={siteAsset("/images/courthouse-hero.webp")} alt="Klasik taş cephe ve yontma sütun detayları" fill priority sizes="100vw" style={{ objectPosition: position }} />
    <div className="wrap hero-content"><p className="eyebrow"><span/>{eyebrow}</p><h1>{title}</h1>{copy && <p className="hero-copy">{copy}</p>}{children}</div>
  </section>;
}
