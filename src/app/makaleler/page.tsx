import type { Metadata } from "next";
import { articles } from "@/data/site";
import { PageHero } from "@/components/page-hero";
import { ArticleExplorer } from "@/components/article-explorer";
export const metadata: Metadata = { title: "Makaleler", description: "Hukuki konularda bilgilendirici yazılar." };
export default function ArticlesPage(){return <><PageHero compact eyebrow="MAKALELER" title="Hukuki gündeme dair notlar." copy="Bilgilendirici içerikler ve genel değerlendirmeler." position="70% center"/><section className="section"><div className="wrap"><ArticleExplorer articles={articles}/><p className="form-note">Makaleler bilgilendirme amacı taşır; hukuki görüş veya somut olaya özel danışmanlık yerine geçmez.</p></div></section></>}
