import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Mail, PhoneCall } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionTitle } from "@/components/section-title";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Seymen Hukuk Bürosu iletişim sayfası.",
};

const address = "Sakarya Mahallesi, Kıbrıs Şehitleri Caddesi, Çatak İş Merkezi, No: 9, Kat: 1, Daire: 1 Osmangazi Bursa";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const contactDetails: [string, ReactNode][] = [
  ["Adres", address],
  [
    "Telefon",
    <>
      <a className="phone-link" href="tel:+905061360111"><PhoneCall size={14} aria-hidden="true" />0506 136 01 11</a>
      <br />
      <a className="phone-link" href="tel:+905064373596"><PhoneCall size={14} aria-hidden="true" />0506 437 35 96</a>
    </>,
  ],
  [
    "E-posta",
    <a className="phone-link" href="mailto:seymennhukuk@gmail.com" key="email"><Mail size={14} aria-hidden="true" />seymennhukuk@gmail.com</a>,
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
            <div className="contact-map">
              <iframe
                className="contact-map-frame"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
                title="Seymen Hukuk Bürosu konumu"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a className="contact-map-link" href={mapUrl} target="_blank" rel="noreferrer">
                Haritada yol tarifi al ↗
              </a>
            </div>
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
