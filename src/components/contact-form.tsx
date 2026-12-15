"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
    <label>Ad Soyad<input name="name" autoComplete="name" required placeholder="Adınız ve soyadınız" /></label>
    <label>E-posta<input name="email" type="email" autoComplete="email" required placeholder="E-posta adresiniz" /></label>
    <label>Telefon<input name="phone" type="tel" autoComplete="tel" placeholder="Telefon numaranız" /></label>
    <label>Mesaj<textarea name="message" required rows={5} placeholder="Mesajınızı yazın" /></label>
    <p className="form-note">Lütfen form üzerinden hassas veya gizli nitelikte hukuki bilgi paylaşmayın.</p>
    <button className="button button-gold" type="submit">Mesajınızı İletin <span aria-hidden="true">→</span></button>
    {sent && <p className="form-status" role="status">Form taslağı hazır. Mesaj iletimi henüz yapılandırılmadı.</p>}
  </form>;
}
