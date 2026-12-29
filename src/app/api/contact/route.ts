import { checkFiles } from "@/data/contact-files";

const recipients = ["seymennhukuk@gmail.com"];

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

// Check the first bytes so a renamed file cannot pass as a document or photo.
function hasExpectedContent(name: string, data: Buffer) {
  const start = data.subarray(0, 8).toString("hex");
  switch (name.split(".").pop()?.toLowerCase()) {
    case "pdf": return data.subarray(0, 1024).includes("%PDF-");
    case "doc": return start === "d0cf11e0a1b11ae1";
    case "docx": return start.startsWith("504b0304");
    case "jpg":
    case "jpeg": return start.startsWith("ffd8ff");
    case "png": return start === "89504e470d0a1a0a";
    default: return false;
  }
}

export async function POST(request: Request) {
  // Keep only the key itself if extra text was pasted along with it.
  const apiKey = process.env.RESEND_API_KEY?.trim().split(/\s+/)[0];
  const from = process.env.RESEND_FROM_EMAIL || "Seymen Hukuk Bürosu <onboarding@resend.dev>";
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
  const files = body.getAll("files").filter((value): value is File => value instanceof File && value.size > 0);
  const fileError = checkFiles(files);
  if (fileError) return Response.json({ error: fileError, field: "files" }, { status: 400 });

  const attachments: { filename: string; content: string }[] = [];
  for (const file of files) {
    const data = Buffer.from(await file.arrayBuffer());
    if (!hasExpectedContent(file.name, data)) {
      return Response.json({ error: "Dosya açılamadı. Lütfen geçerli bir PDF, Word, JPG veya PNG dosyası seçin.", field: "files" }, { status: 400 });
    }
    attachments.push({ filename: file.name.replace(/[\\/\r\n]/g, "_").slice(-120), content: data.toString("base64") });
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
