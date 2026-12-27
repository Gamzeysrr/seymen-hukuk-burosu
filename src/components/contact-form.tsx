"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      setStatus(response.ok ? "sent" : "error");
      if (response.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Ad Soyad<input name="name" autoComplete="name" required maxLength={120} placeholder="Adınız ve soyadınız" /></label>
      <label>E-posta<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="E-posta adresiniz" /></label>
      <label>Telefon<input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Telefon numaranız" /></label>
      <label>Mesaj<textarea name="message" required maxLength={5000} rows={5} placeholder="Mesajınızı yazın" /></label>
      <p className="form-note">Lütfen form üzerinden hassas veya gizli nitelikte hukuki bilgi paylaşmayın.</p>
      <button className="button button-gold" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Gönderiliyor…" : "Mesajınızı İletin"} <span aria-hidden="true">→</span>
      </button>
      {status === "sent" && <p className="form-status" role="status">Mesajınız iletildi. Teşekkür ederiz.</p>}
      {status === "error" && <p className="form-status" role="alert">Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya telefonla ulaşın.</p>}
    </form>
  );
}
