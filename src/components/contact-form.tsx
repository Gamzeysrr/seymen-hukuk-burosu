"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { allowedExtensions, checkFiles } from "@/data/contact-files";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [fileError, setFileError] = useState("");

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    setFileError(checkFiles(Array.from(event.currentTarget.files ?? [])));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fileInput = form.elements.namedItem("files") as HTMLInputElement;
    const problem = checkFiles(Array.from(fileInput.files ?? []));
    setFileError(problem);
    if (problem) {
      setStatus("idle");
      fileInput.focus();
      return;
    }
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      if (response.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      const result = await response.json().catch(() => null);
      if (result?.field === "files") {
        setFileError(result.error);
        setStatus("idle");
        fileInput.focus();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Ad Soyad<input name="name" autoComplete="name" required maxLength={120} placeholder="Adınız ve soyadınız" /></label>
      <label>E-posta<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="E-posta adresiniz" /></label>
      <label>Telefon (isteğe bağlı)<input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Telefon numaranız" /></label>
      <label>Mesaj<textarea name="message" required maxLength={5000} rows={5} placeholder="Mesajınızı yazın" /></label>
      <div className="form-files">
        <label htmlFor="contact-files">Dosya ekle (isteğe bağlı)</label>
        <input
          id="contact-files"
          name="files"
          type="file"
          multiple
          accept={allowedExtensions.map((extension) => `.${extension}`).join(",")}
          onChange={handleFiles}
          aria-invalid={fileError ? true : undefined}
          aria-describedby={fileError ? "contact-files-help contact-files-error" : "contact-files-help"}
        />
        <p id="contact-files-help" className="form-files-help">PDF, Word, JPG veya PNG. En fazla 3 dosya, toplam 4 MB.</p>
        {fileError && <p id="contact-files-error" className="form-files-error" role="alert">{fileError}</p>}
      </div>
      <p className="form-note">Dosya eklemeniz zorunlu değildir. Lütfen sağlık bilgisi, kimlik fotokopisi gibi hassas veya gizli belgeleri form üzerinden göndermeyin.</p>
      <p className="form-legal">Kişisel verilerinizin nasıl işlendiğini <Link href="/kvkk">KVKK Aydınlatma Metni</Link>’nden öğrenebilirsiniz.</p>
      <button className="button button-gold" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Gönderiliyor…" : "Mesajınızı İletin"} <span aria-hidden="true">→</span>
      </button>
      {status === "sent" && <p className="form-status" role="status">Mesajınız iletildi. Teşekkür ederiz.</p>}
      {status === "error" && <p className="form-status" role="alert">Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya telefonla ulaşın.</p>}
    </form>
  );
}
