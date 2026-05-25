import { NextResponse } from "next/server";

/**
 * POST /api/contact
 *
 * Primește un mesaj din formularul de contact. Acum doar validează și loghează.
 * Pentru a-l primi pe email, vezi instrucțiunile din `api/rezervare/route.ts`
 * (același pattern cu nodemailer).
 */

type ContactPayload = { name?: string; email?: string; message?: string };

export async function POST(request: Request) {
  let data: ContactPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalid." }, { status: 400 });
  }

  if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
    return NextResponse.json(
      { error: "Completează nume, email și mesaj." },
      { status: 422 },
    );
  }

  console.log("✉️  Mesaj contact nou:", {
    nume: data.name,
    email: data.email,
    mesaj: data.message,
    primit: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
