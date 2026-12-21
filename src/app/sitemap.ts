import type { MetadataRoute } from "next";
import { articles, founders, practiceAreas } from "@/data/site";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const paths = ["", "/hakkimizda", "/calisma-alanlari", "/ekibimiz", "/makaleler", "/iletisim", "/kvkk", "/gizlilik", ...practiceAreas.map(x=>`/calisma-alanlari/${x.slug}`), ...founders.map(x=>`/ekibimiz/${x.slug}`), ...articles.map(x=>`/makaleler/${x.slug}`)]; return paths.map(path=>({url:`${base}${path}`,lastModified:new Date()})); }
