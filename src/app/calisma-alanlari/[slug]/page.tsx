import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { practiceAreas, siteAsset } from "@/data/site";
import { practiceDetails } from "@/data/practice-details";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
export function generateStaticParams(){return practiceAreas.map(area=>({slug:area.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const area=practiceAreas.find(x=>x.slug===slug);return {title:area?.title??"Çalışma Alanı",description:area?.description}}
export default async function PracticeDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const area=practiceAreas.find(x=>x.slug===slug);if(!area)notFound();const details=practiceDetails[area.slug];return <><PageHero compact eyebrow="ÇALIŞMA ALANLARI" title={area.title} copy={area.description}/><section className="section"><div className="wrap editorial-grid"><div className="editorial-copy"><p className="eyebrow"><span/>GENEL BİLGİ</p><h2>Konuyu kendi koşulları içinde ele alıyoruz.</h2><p className="practice-intro">{details.intro}</p><h3 className="practice-topics-title">Başlıca konular</h3><ul className="practice-topics">{details.topics.map(topic=><li key={topic}>{topic}</li>)}</ul><p className="practice-note">Bu sayfa genel bilgilendirme amacı taşır. Her konu, kendi koşulları ve yürürlükteki mevzuat çerçevesinde değerlendirilir.</p><Link href="/iletisim" className="button button-gold">İletişime Geçin →</Link></div><div className="practice-photo"><Image src={siteAsset(`/images/calisma-alanlari/${area.slug}.webp`)} alt={details.imageAlt} fill sizes="(max-width: 699px) 100vw, 50vw"/></div></div></section></>}
