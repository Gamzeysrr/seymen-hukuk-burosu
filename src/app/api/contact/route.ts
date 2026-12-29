const recipients = ["seymennhukuk@gmail.com"];

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  // Keep only the key itself if extra text was pasted along with it.
  const apiKey = process.env.RESEND_API_KEY?.trim().split(/\s+/)[0];
  const from = process.env.RESEND_FROM_EMAIL || "Seymen Hukuk Bürosu <onboarding@resend.dev>";
  if (!apiKey) {
    return Response.json({ error: "Email service is not configured." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please check the required fields." }, { status: 400 });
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
      text: `Ad Soyad: ${name}\nE-posta: ${email}\nTelefon: ${phone || "Belirtilmedi"}\n\nMesaj:\n${message}`,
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
