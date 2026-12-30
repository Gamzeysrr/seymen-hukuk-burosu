import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Scale } from "lucide-react";
import { SectionTitle } from "@/components/section-title";
import { founders, intro, siteAsset } from "@/data/site";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return <>
    <PageHero eyebrow="SEYMEN HUKUK BÜROSU" title={<>Hukukta güven,<br />yaklaşımda denge.</>} copy={intro}><div className="hero-actions"><Link href="/hakkimizda" className="button button-outline">Bizi Tanıyın <ArrowRight size={17} /></Link><Link href="/calisma-alanlari" className="text-link">Çalışma Alanları <ArrowRight size={16} /></Link></div></PageHero>
    <section className="section section-ivory home-approach"><div className="wrap"><SectionTitle eyebrow="YAKLAŞIMIMIZ" title="Hukukta güven, yaklaşımda denge." copy="Hukuki bilgi ve etik değerler ışığında; hak ve menfaatleri dengeli, öngörülü ve çözüm odaklı bir yaklaşımla ele alıyoruz." centered/><div className="center-link"><Link href="/hakkimizda" className="text-link">Bizi Tanıyın <ArrowRight size={16}/></Link></div></div></section>
    <section className="section section-paper home-practices"><div className="wrap"><SectionTitle eyebrow="ÇALIŞMA ALANLARIMIZ" title="Hukuki ihtiyaçlara bütüncül bakış." centered/><Reveal className="card-grid"><Link className="area-card" href="/calisma-alanlari"><Scale className="area-icon" size={34} strokeWidth={1.35}/><h3>Tüm Çalışma Alanlarımız</h3><span className="arrow">Detayları Gör →</span></Link></Reveal></div></section>
    <section className="founders-band"><div className="wrap founders-inner"><div className="founders-heading"><p className="eyebrow">KURUCU ORTAKLAR</p><div className="founders-heading-rule" aria-hidden="true"><span/><Scale size={25} strokeWidth={1.35}/><span/></div></div><div className="founders-layout"><Link className="founder-name founder-left" href="/ekibimiz"><span className="founder-name-text">{founders[0].name}</span><span className="founder-role">Kurucu Ortak</span><span className="founder-divider"/><span className="founder-profile">Profil Detayı <ArrowRight size={17}/></span></Link><Image className="justice-image" src={siteAsset("/images/lady-justice-reference.webp")} alt="Örnekteki bronz Adalet heykeli, elinde terazi ve kılıç" width={930} height={1691} sizes="(max-width: 699px) 45vw, 30vw"/><Link className="founder-name founder-right" href="/ekibimiz"><span className="founder-name-text">{founders[1].name}</span><span className="founder-role">Kurucu Ortak</span><span className="founder-divider"/><span className="founder-profile">Profil Detayı <ArrowRight size={17}/></span></Link></div></div></section>
    <section className="section section-ivory"><div className="wrap cta-panel"><div><p className="eyebrow">İLETİŞİM</p><h2>Bir konuyu görüşmek ister misiniz?</h2></div><Link href="/iletisim" className="button button-outline">İletişime Geçin <ArrowRight size={17}/></Link></div></section>
  </>;
}
