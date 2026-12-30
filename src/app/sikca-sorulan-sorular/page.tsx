import type { Metadata } from "next";
import { siteAsset } from "@/data/site";
import Image from "next/image";
import Link from "next/link";
import { FaqNav } from "@/components/faq-nav";
import { PageHero } from "@/components/page-hero";
import { faqGroups } from "@/data/faq";

export const metadata: Metadata = { title: "Sıkça Sorulan Sorular", description: "İş, aile, gayrimenkul, icra, ceza, ticaret ve idare hukukunda sıkça sorulan sorular ve genel bilgiler." };

export default function FaqPage() {
  return <>
    <PageHero compact eyebrow="SIKÇA SORULAN SORULAR" title="Merak edilenlere açık yanıtlar." copy="Hukuki süreçlere dair en çok sorulan sorular ve genel bilgiler." position="70% center"/>
    <section className="section section-ivory faq-section"><div className="wrap faq-layout">
      <FaqNav topics={faqGroups.map(({ id, title }) => ({ id, title }))}/>
      <div>
        {faqGroups.map((group, groupIndex) => <section className="faq-group" id={group.id} key={group.id}><h2>{group.title}</h2>{group.items.map((item, index) => <details className="faq-item" key={item.question} open={groupIndex === 0 && index === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>)}
        <p className="faq-note">Bu sayfadaki bilgiler genel bilgilendirme amacı taşır; somut olaya özel hukuki görüş yerine geçmez.</p>
      </div>
    </div></section>
    <section className="about-founder team-contact"><div className="wrap about-founder-inner">
      <div className="about-founder-copy"><p className="eyebrow"><span/>İLETİŞİM</p><h2>Sorunuzun yanıtını bulamadınız mı?</h2><Link href="/iletisim" className="button button-gold">İletişime Geçin →</Link></div>
      <Image src={siteAsset("/images/lady-justice-reference.webp")} alt="Bronz Adalet heykeli, elinde terazi ve kılıç" width={930} height={1691} sizes="(max-width: 699px) 100vw, 38vw"/>
    </div></section>
  </>;
}
