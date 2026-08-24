import { NextRequest } from "next/server";

export const runtime = "nodejs";

/**
 * Endpoint público de inscrição na newsletter.
 * Aqui só validamos e devolvemos 200 — o envio real ficaria plugado
 * em um provedor (Resend, Mailchimp, etc.).
 */
export async function POST(req: NextRequest) {
  let body: { email?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  if (!isValidEmail(email)) {
    return Response.json({ error: "Invalid email" }, { status: 400 });
  }

  // TODO: persistir / enviar para provedor
  return Response.json({ ok: true, email });
}

function isValidEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
}
