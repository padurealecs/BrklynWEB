import { NextResponse } from "next/server";

/**
 * POST /api/rezervare
 *
 * Primește o cerere de rezervare de la formular, o validează și o procesează.
 *
 * 🔧 ACUM: doar validează și o scrie în log-ul serverului (vizibil în terminal).
 *     Formularul funcționează imediat — clientul primește confirmare, iar varianta
 *     WhatsApp trimite mesajul direct pe telefonul restaurantului.
 *
 * 📨 CA SĂ PRIMEȘTI REZERVĂRILE PE EMAIL: decomentează blocul de mai jos și
 *     instalează nodemailer (`npm i nodemailer`). Pune credențialele în .env.local:
 *       SMTP_HOST=...   SMTP_USER=...   SMTP_PASS=...   RESERVATION_TO=adresa@restaurant.ro
 */

type ReservationPayload = {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  time?: string;
  guests?: string;
  notes?: string;
};

export async function POST(request: Request) {
  let data: ReservationPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalid." }, { status: 400 });
  }

  // Validare minimă a câmpurilor obligatorii
  const required: (keyof ReservationPayload)[] = ["name", "phone", "date", "time", "guests"];
  const missing = required.filter((f) => !data[f]?.toString().trim());
  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Câmpuri lipsă: ${missing.join(", ")}` },
      { status: 422 },
    );
  }

  // Log pe server (deschide terminalul `npm run dev` ca să vezi rezervările)
  console.log("📅 Rezervare nouă:", {
    nume: data.name,
    telefon: data.phone,
    email: data.email || "—",
    data: data.date,
    ora: data.time,
    persoane: data.guests,
    observatii: data.notes || "—",
    primit: new Date().toISOString(),
  });

  // ─── Trimitere pe email (decomentează după `npm i nodemailer`) ────────────
  // import nodemailer at top of file: `import nodemailer from "nodemailer";`
  //
  // const transporter = nodemailer.createTransport({
  //   host: process.env.SMTP_HOST,
  //   port: 587,
  //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  // });
  // await transporter.sendMail({
  //   from: `"Site Brooklyn" <${process.env.SMTP_USER}>`,
  //   to: process.env.RESERVATION_TO,
  //   subject: `Rezervare nouă — ${data.name} (${data.guests} pers, ${data.date} ${data.time})`,
  //   text: JSON.stringify(data, null, 2),
  // });

  return NextResponse.json({ ok: true });
}
