import { NextResponse } from "next/server";

/**
 * Server-side contact form handler.
 *
 * Set CONTACT_WEBHOOK_URL to any service that accepts a JSON POST
 * (for example a Formspree endpoint, a Make/Zapier webhook or a Google Apps Script web app),
 * and set NEXT_PUBLIC_CONTACT_FORM_ENABLED=true so the form posts here.
 * Without these variables the form uses the WhatsApp fallback and never calls this route.
 */

interface Payload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  category?: unknown;
  message?: unknown;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ ok: false, error: "Contact form delivery is not configured." }, { status: 501 });
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const data = {
    name: str(body.name, 120),
    phone: str(body.phone, 30),
    email: str(body.email, 160),
    category: str(body.category, 80),
    message: str(body.message, 3000),
    source: "automatica-website",
    submittedAt: new Date().toISOString(),
  };

  if (data.name.length < 2 || !/^\+?\d[\d\s-]{8,15}\d$/.test(data.phone) || data.message.length < 10 || !data.category) {
    return NextResponse.json({ ok: false, error: "Please check the form fields." }, { status: 422 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return NextResponse.json({ ok: false, error: "Delivery failed." }, { status: 502 });
  }
}
