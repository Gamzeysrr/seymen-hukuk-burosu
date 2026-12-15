import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionTitle } from "@/components/section-title";
import { PageHero } from "@/components/page-hero";
export const metadata: Metadata = { title: "İletişim", description: "Seymen Hukuk Bürosu iletişim sayfası." };
export default function ContactPage(){return <><PageHero compact eyebrow="İLETİŞİM" title="Bizimle iletişime geçin." copy="Sorularınız, bilgi talepleriniz ve iş birliği konuları için bize ulaşabilirsiniz." position="78% center"/><section className="section contact-section"><div className="wrap contact-grid"><aside><SectionTitle eyebrow="İLETİŞİM BİLGİLERİ" title="Bize ulaşın"/><div className="contact-details">{[["Adres","Bilgi eklenecek"],["Telefon","Bilgi eklenecek"],["E-posta","Bilgi eklenecek"],["Çalışma Saatleri","Bilgi eklenecek"]].map(([a,b])=><div className="contact-detail" key={a}><span>{a}</span><strong>{b}</strong></div>)}</div><div className="map-placeholder">HARİTA ALANI · KONUM EKLENECEK</div></aside><div className="contact-form-panel"><SectionTitle eyebrow="İLETİŞİM FORMU" title="Mesajınızı iletin"/><ContactForm/></div></div></section></>}
