import type { Metadata } from "next";
import Link from "next/link";
import { founders, siteAsset } from "@/data/site";
import { PhotoPanel } from "@/components/photo-panel";
import { PageHero } from "@/components/page-hero";
import Image from "next/image";
export const metadata: Metadata = { title: "Ekibimiz", description: "Seymen Hukuk Bürosu kurucu ortakları." };
export default function TeamPage(){return <><PageHero compact eyebrow="EKİBİMİZ" title="Birlikte düşünen, özenle çalışan bir ekip."/><section className="section section-ivory team-section"><div className="wrap"><p className="team-intro">Kurucu ortaklar hakkında eğitim, mesleki geçmiş ve çalışma alanı bilgileri doğrulandıkça bu sayfada paylaşılacaktır.</p><div className="team-grid">{founders.map((person,index)=><article className="team-card" key={person.slug}><PhotoPanel className={`team-photo team-photo-${index+1}`} label="Klasik taş kemer ve sütun detayı"/><div className="team-person"><h2>{person.name}</h2><span className="gold-rule"/><small>Kurucu Ortak</small><Link href={`/ekibimiz/${person.slug}`} className="text-link">Profil Detayı →</Link></div><div className="team-facts"><p><strong>Eğitim</strong><span>Bilgi eklenecek</span></p><p><strong>Mesleki Geçmiş</strong><span>Bilgi eklenecek</span></p><p><strong>Çalışma Alanları</strong><span>Bilgi eklenecek</span></p></div></article>)}</div></div></section><section className="justice-footer"><Image src={siteAsset("/images/lady-justice.png")} alt="Adalet heykeli" fill sizes="100vw"/><div className="justice-footer-shade"/></section></>}
