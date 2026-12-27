import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Scale } from "lucide-react";
import { founders, siteAsset } from "@/data/site";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Ekibimiz", description: "Seymen Hukuk Bürosu kurucu ortakları." };

const profiles: Record<string, { photo: string; background: string; position: string; bio: string[] }> = {
  "Beyza Nur Seymen": {
    photo: "/images/beyza-nur-seymen.webp",
    background: "/images/colonnade-interior.png",
    position: "50% 42%",
    bio: [
      "Ankara’da doğdu. Lise öğrenimini Hazım Kulak Anadolu Lisesi’nde tamamladıktan sonra Eskişehir’deki Anadolu Üniversitesi Hukuk Fakültesi’nden mezun oldu. 2026 yılında Bursa Barosu’na kayıtlı olarak avukatlık mesleğine başladı.",
      "Seymen Hukuk Bürosu’nun kurucu ortağıdır. Çalışmalarında her konuyu kendi koşulları içinde, özenle ele almayı esas alır.",
    ],
  },
  "Fatma Nur Seymen": {
    photo: "/images/fatma-nur-seymen.webp",
    background: "/images/courthouse-hero.png",
    position: "82% 30%",
    bio: [
      "Çukurova Üniversitesi Hukuk Fakültesi’nden 2019 yılında mezun oldu. Avukatlık stajını tamamlamasının ardından 2021 yılında ruhsatını alarak avukatlık mesleğine başladı.",
      "Seymen Hukuk Bürosu’nun kurucu ortağıdır. Çalışmalarında açık iletişime ve hukuki süreçlerin anlaşılır biçimde paylaşılmasına önem verir.",
    ],
  },
};

export default function TeamPage() {
  return <>
    <PageHero compact eyebrow="EKİBİMİZ" title="Birlikte düşünen, özenle çalışan bir ekip."/>
    <section className="section section-ivory team-section"><div className="wrap">
      <div className="team-head"><h2>Kurucu Ortaklar</h2><div className="founders-heading-rule" aria-hidden="true"><span/><Scale size={25} strokeWidth={1.35}/><span/></div></div>
      <div className="team-grid">{founders.map((person) => {
        const profile = profiles[person.name];
        return <article className="team-card" key={person.slug}>
          <div className="photo-panel team-photo"><Image src={siteAsset(profile.background)} alt="" fill sizes="(max-width: 699px) 100vw, 50vw" style={{ objectPosition: profile.position }}/></div>
          <div className="team-portrait"><Image src={siteAsset(profile.photo)} alt={`${person.name}, avukat cübbesiyle portre fotoğrafı`} width={792} height={1056} sizes="264px"/></div>
          <div className="team-person"><h3>{person.name}</h3><span className="gold-rule"/><small>Kurucu Ortak</small></div>
          <div className="team-bio">{profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </article>;
      })}</div>
    </div></section>
    <section className="about-founder team-contact"><div className="wrap about-founder-inner">
      <div className="about-founder-copy"><p className="eyebrow"><span/>İLETİŞİM</p><h2>Bir konuyu görüşmek ister misiniz?</h2><Link href="/iletisim" className="button button-gold">İletişime Geçin →</Link></div>
      <Image src={siteAsset("/images/lady-justice-reference.png")} alt="Bronz Adalet heykeli, elinde terazi ve kılıç" width={930} height={1691} sizes="(max-width: 699px) 100vw, 38vw"/>
    </div></section>
  </>;
}
