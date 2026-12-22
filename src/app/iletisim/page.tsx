import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { SectionTitle } from "@/components/section-title";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Seymen Hukuk Bürosu iletişim sayfası.",
};

const address = "Sakarya Mahallesi, Kıbrıs Şehitleri Caddesi, Çatak İş Merkezi, No: 9, Kat: 1, Daire: 1";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const contactDetails: [string, ReactNode][] = [
  ["Adres", address],
  [
    "Telefon",
    <>
      <a href="tel:+905061360111">0506 136 01 11</a>
      <br />
      <a href="tel:+905064373596">0506 437 35 96</a>
    </>,
  ],
  ["Çalışma Saatleri", "Hafta içi 09.00–18.00"],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="İLETİŞİM"
        title="Bizimle iletişime geçin."
        copy="Sorularınız, bilgi talepleriniz ve iş birliği konuları için bize ulaşabilirsiniz."
        position="78% center"
      />
      <section className="section contact-section">
        <div className="wrap contact-grid">
          <aside>
            <SectionTitle eyebrow="İLETİŞİM BİLGİLERİ" title="Bize ulaşın" />
            <div className="contact-details">
              {contactDetails.map(([label, value]) => (
                <div className="contact-detail" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <a className="map-placeholder" href={mapUrl} target="_blank" rel="noreferrer">
              HARİTADA GÖRÜNTÜLE · ↗
            </a>
          </aside>
          <div className="contact-form-panel">
            <SectionTitle eyebrow="İLETİŞİM FORMU" title="Mesajınızı iletin" />
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
