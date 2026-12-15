import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BriefcaseBusiness, Landmark, Scale } from "lucide-react";
import { SectionTitle } from "@/components/section-title";
import { founders, intro } from "@/data/site";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return <>
    <PageHero eyebrow="SEYMEN HUKUK BÜROSU" title={<>Hukukta güven,<br />yaklaşımda denge.</>} copy={intro}><div className="hero-actions"><Link href="/hakkimizda" className="button button-outline">Bizi Tanıyın <ArrowRight size={17} /></Link><Link href="/calisma-alanlari" className="text-link">Çalışma Alanları <ArrowRight size={16} /></Link></div></PageHero>
    <section className="section section-ivory home-approach"><div className="wrap"><SectionTitle eyebrow="YAKLAŞIMIMIZ" title="Hukukta güven, yaklaşımda denge." copy="Hukuki bilgi ve etik değerler ışığında; hak ve menfaatleri dengeli, öngörülü ve çözüm odaklı bir yaklaşımla ele alıyoruz." centered/><div className="center-link"><Link href="/hakkimizda" className="text-link">Bizi Tanıyın <ArrowRight size={16}/></Link></div></div></section>
    <section className="section section-paper home-practices"><div className="wrap"><SectionTitle eyebrow="ÇALIŞMA ALANLARIMIZ" title="Hukuki ihtiyaçlara bütüncül bakış." copy="Aşağıdaki başlıklar başlangıç taslağıdır; büromuzun hizmet kapsamı teyit edildiğinde güncellenecektir." centered/><Reveal className="card-grid">{[{title:"Özel Hukuk",text:"Kişisel hak ve menfaatlerin korunmasına yönelik hukuki değerlendirmeler."},{title:"Kamu Hukuku",text:"İdare ve kamu düzenine ilişkin süreçlere yönelik genel hukuki destek."},{title:"Ceza Hukuku",text:"Savunma hakkı ve yargılama ilkeleri çerçevesinde hukuki değerlendirme."}].map((area,i)=>{const Icon=[Scale,Landmark,BriefcaseBusiness][i];return <Link className="area-card" href="/calisma-alanlari" key={area.title}><Icon className="area-icon" size={34} strokeWidth={1.35}/><h3>{area.title}</h3><p>{area.text}</p><span className="arrow">Detayları Gör →</span></Link>})}</Reveal><div className="center-link"><Link href="/calisma-alanlari" className="text-link">Tüm çalışma alanları <ArrowRight size={16}/></Link></div></div></section>
    <section className="founders-band"><div className="wrap founders-inner"><p className="eyebrow">KURUCU ORTAKLAR</p><div className="founders-layout"><Link className="founder-name founder-left" href={`/ekibimiz/${founders[0].slug}`}><span>{founders[0].name}</span><small>Profil Detayı →</small></Link><Image className="justice-image" src="/images/lady-justice-cutout.png" alt="Elinde adalet terazisi ve kılıç tutan bronz Adalet heykeli" width={941} height={1672} sizes="(max-width: 699px) 38vw, 30vw"/><Link className="founder-name founder-right" href={`/ekibimiz/${founders[1].slug}`}><span>{founders[1].name}</span><small>Profil Detayı →</small></Link></div></div></section>
    <section className="section section-ivory"><div className="wrap cta-panel"><div><p className="eyebrow">İLETİŞİM</p><h2>Bir konuyu görüşmek ister misiniz?</h2></div><Link href="/iletisim" className="button button-outline">İletişime Geçin <ArrowRight size={17}/></Link></div></section>
  </>;
}
