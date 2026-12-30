import Image from "next/image";
import { siteAsset } from "@/data/site";

export function PhotoPanel({ className = "", label }: { className?: string; label?: string }) {
  return <div className={`photo-panel ${className}`}><Image src={siteAsset("/images/colonnade-interior.webp")} alt={label ?? "Klasik taş kemerli iç mekân"} fill sizes="(max-width: 699px) 100vw, 50vw" /><span className="photo-label">{label ?? "SEYMEN HUKUK BÜROSU"}</span></div>;
}
