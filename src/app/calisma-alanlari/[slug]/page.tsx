import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { practiceAreas } from "@/data/site";
import { PhotoPanel } from "@/components/photo-panel";
import { PageHero } from "@/components/page-hero";
export function generateStaticParams(){return practiceAreas.map(area=>({slug:area.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const area=practiceAreas.find(x=>x.slug===slug);return {title:area?.title??"Çalışma Alanı"}}
export default async function PracticeDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const area=practiceAreas.find(x=>x.slug===slug);if(!area)notFound();return <><PageHero compact eyebrow="ÇALIŞMA ALANLARI" title={area.title} copy={area.description}/><section className="section"><div className="wrap editorial-grid"><div className="editorial-copy"><p className="eyebrow"><span/>GENEL BİLGİ</p><h2>Konuyu kendi koşulları içinde ele alıyoruz.</h2><p>Bu sayfa, ilgili çalışma alanının kapsamı ve büromuzun çalışma biçimi doğrulanmış bilgilerle tamamlanmak üzere hazırlanmıştır. Hukuki değerlendirmeler somut olayın özelliklerine ve yürürlükteki mevzuata göre değişebilir.</p><Link href="/iletisim" className="button button-gold">İletişime Geçin →</Link></div><PhotoPanel className="meeting" label="Seymen Hukuk Bürosu çalışma alanı"/></div></section></>}
