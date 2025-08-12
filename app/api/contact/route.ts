import { NextRequest, NextResponse } from "next/server";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, message, consent, company } = await req.json();
    if (company) return NextResponse.json({ ok: true }, { status: 200 }); // honeypot silently succeed
    if (!name || String(name).trim().length < 2)
      return NextResponse.json({ error: "invalid_name" }, { status: 400 });
    if (!email || !isValidEmail(email))
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    if (!message || String(message).trim().length < 20)
      return NextResponse.json({ error: "invalid_message" }, { status: 400 });
    if (!consent)
      return NextResponse.json({ error: "missing_consent" }, { status: 400 });

    // Placeholder: mail/CRM integration could be added here
    console.log("[Contact]", { name, email, message: String(message).slice(0, 200) });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}


