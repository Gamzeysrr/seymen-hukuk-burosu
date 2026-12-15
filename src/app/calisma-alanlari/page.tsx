import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, ChartNoAxesColumnIncreasing, House, UsersRound, Scale, Landmark, Building2 } from "lucide-react";
import { practiceAreas } from "@/data/site";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
export const metadata: Metadata = { title: "Çalışma Alanları", description: "Seymen Hukuk Bürosu çalışma alanları." };
const iconMap: Record<string, typeof BriefcaseBusiness> = { briefcase: BriefcaseBusiness, chart: ChartNoAxesColumnIncreasing, home: House, users: UsersRound, scale: Scale, landmark: Landmark, building: Building2 };
export default function PracticePage(){return <><PageHero compact eyebrow="ÇALIŞMA ALANLARI" title="Hukuki ihtiyaçlara dikkatli bir bakış." copy="Aşağıdaki başlıklar başlangıç taslağıdır; büromuzun hizmet kapsamı doğrulandığında güncellenecektir."/><section className="section section-ivory practice-section"><div className="wrap"><Reveal className="practice-card-grid">{practiceAreas.map(area=>{const Icon=iconMap[area.icon];return <Link className="practice-card" href={`/calisma-alanlari/${area.slug}`} key={area.slug}><Icon className="area-icon" size={38} strokeWidth={1.3}/><h2>{area.title}</h2><span className="gold-rule"/><p>{area.description}</p><span className="arrow">Detayları Gör →</span></Link>})}</Reveal></div></section><section className="section section-green practice-cta"><div className="wrap cta-panel"><div><p className="eyebrow">İLETİŞİM</p><h2>Bir konuyu görüşmek için bize ulaşın.</h2></div><Link href="/iletisim" className="button button-outline">İletişim <ArrowRight size={17}/></Link></div></section></>}
