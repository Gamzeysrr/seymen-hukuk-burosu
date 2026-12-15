import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/site";
import { PhotoPanel } from "@/components/photo-panel";
import { PageHero } from "@/components/page-hero";
export function generateStaticParams(){return articles.map(article=>({slug:article.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const article=articles.find(x=>x.slug===slug);return {title:article?.title??"Makale"}}
export default async function ArticleDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const article=articles.find(x=>x.slug===slug);if(!article)notFound();return <><PageHero compact eyebrow={article.category} title={article.title} copy={`${article.date} · ${article.read}`} position={article.imagePosition}/><section className="section"><div className="wrap editorial-grid"><article className="editorial-copy"><p className="eyebrow"><span/>BİLGİLENDİRME</p><h2>Genel bir değerlendirme.</h2><p>{article.summary}</p><p>Bu içerik, yayına hazırlanacak örnek bir taslaktır. Doğrulanmış kaynaklar ve güncel mevzuatla tamamlanmadan hukuki bilgi olarak değerlendirilmemelidir.</p><p>Hukuki konular somut olayın özelliklerine göre değişebilir. Bu metin, kişiye özel hukuki görüş yerine geçmez.</p><Link href="/makaleler" className="text-link">← Makalelere dön</Link></article><PhotoPanel className="meeting" label="Seymen Hukuk Bürosu çalışma alanı"/></div></section></>}
