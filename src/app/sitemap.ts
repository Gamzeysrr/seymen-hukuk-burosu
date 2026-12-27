import type { MetadataRoute } from "next";
import { practiceAreas } from "@/data/site";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const paths = ["", "/hakkimizda", "/calisma-alanlari", "/ekibimiz", "/sikca-sorulan-sorular", "/iletisim", "/kvkk", "/gizlilik", ...practiceAreas.map(x=>`/calisma-alanlari/${x.slug}`)]; return paths.map(path=>({url:`${base}${path}`,lastModified:new Date()})); }
