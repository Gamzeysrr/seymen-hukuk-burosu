// Shared by the Next.js route and the Cloudflare Pages function, so it uses only web-standard APIs.
import { checkFiles } from "../data/contact-files";

const recipients = ["seymennhukuk@gmail.com"];

type ContactEnv = { RESEND_API_KEY?: string; RESEND_FROM_EMAIL?: string };

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

// Check the first bytes so a renamed file cannot pass as a document or photo.
function hasExpectedContent(name: string, data: Uint8Array) {
  const start = Array.from(data.subarray(0, 8), (byte) => byte.toString(16).padStart(2, "0")).join("");
  switch (name.split(".").pop()?.toLowerCase()) {
    case "pdf": return String.fromCharCode(...data.subarray(0, 1024)).includes("%PDF-");
    case "doc": return start === "d0cf11e0a1b11ae1";
    case "docx": return start.startsWith("504b0304");
    case "jpg":
    case "jpeg": return start.startsWith("ffd8ff");
    case "png": return start === "89504e470d0a1a0a";
    default: return false;
  }
}

function toBase64(data: Uint8Array) {
  // The built-in encoder is much faster and Cloudflare limits CPU time; fall back where it is missing.
  const native = (data as Uint8Array & { toBase64?: () => string }).toBase64;
  if (native) return native.call(data);
  const parts: string[] = [];
  for (let i = 0; i < data.length; i += 0x8000) parts.push(String.fromCharCode(...data.subarray(i, i + 0x8000)));
  return btoa(parts.join(""));
}

export async function handleContact(request: Request, env: ContactEnv) {
  // Keep only the key itself if extra text was pasted along with it.
  const apiKey = env.RESEND_API_KEY?.trim().split(/\s+/)[0];
  const from = env.RESEND_FROM_EMAIL || "Seymen Hukuk Bürosu <iletisim@seymenhukuk.com>";
  if (!apiKey) {
    return Response.json({ error: "Email service is not configured." }, { status: 503 });
  }

  let body: FormData;
  try {
    body = await request.formData();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.get("name"), 120).replace(/\s+/g, " ");
  const email = clean(body.get("email"), 254);
  const phone = clean(body.get("phone"), 40);
  const message = clean(body.get("message"), 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please check the required fields." }, { status: 400 });
  }

  // Browsers send an empty file when nothing is selected.
  const files = body.getAll("files").filter((value): value is File => typeof value !== "string" && value.size > 0);
  const fileError = checkFiles(files);
  if (fileError) return Response.json({ error: fileError, field: "files" }, { status: 400 });

  const attachments: { filename: string; content: string }[] = [];
  for (const file of files) {
    const data = new Uint8Array(await file.arrayBuffer());
    if (!hasExpectedContent(file.name, data)) {
      return Response.json({ error: "Dosya açılamadı. Lütfen geçerli bir PDF, Word, JPG veya PNG dosyası seçin.", field: "files" }, { status: 400 });
    }
    attachments.push({ filename: file.name.replace(/[\\/\r\n]/g, "_").slice(-120), content: toBase64(data) });
  }

  let resendResponse: Response;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: email,
        subject: `İletişim formu: ${name}`,
        text: `Ad Soyad: ${name}\nE-posta: ${email}\nTelefon: ${phone || "Belirtilmedi"}\nEk dosya: ${attachments.length || "Yok"}\n\nMesaj:\n${message}`,
        ...(attachments.length ? { attachments } : {}),
      }),
    });
  } catch {
    // Do not log the error: it can contain the API key.
    console.error("Contact form email request failed");
    return Response.json({ error: "Email could not be sent." }, { status: 502 });
  }

  if (!resendResponse.ok) {
    console.error("Resend rejected contact form email", resendResponse.status);
    return Response.json({ error: "Email could not be sent." }, { status: 502 });
  }
  return Response.json({ success: true });
}
