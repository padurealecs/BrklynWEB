"use client";

import { useState } from "react";
import { whatsappNumber, site } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";

const todayISO = () => new Date().toISOString().split("T")[0];

export function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "19:00",
    guests: "2",
    notes: "",
  });

  const update =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const whatsappText = encodeURIComponent(
    `Bună! Aș dori o rezervare la ${site.name} ${site.city}:\n` +
      `• Nume: ${form.name}\n` +
      `• Data: ${form.date}\n` +
      `• Ora: ${form.time}\n` +
      `• Persoane: ${form.guests}\n` +
      `• Telefon: ${form.phone}` +
      (form.notes ? `\n• Observații: ${form.notes}` : ""),
  );
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/rezervare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-success/40 bg-success/5 p-10 text-center">
        <p className="display-xl text-5xl text-success">✓</p>
        <h3 className="display-xl mt-4 text-3xl text-cream">
          Cerere trimisă
        </h3>
        <p className="mt-3 max-w-md mx-auto text-sm text-cream/70">
          Te contactăm la <span className="mono text-mustard">{form.phone}</span> pentru confirmare.
          Mulțumim, {form.name.split(" ")[0] || "drag client"}.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-neon justify-center">
            Trimite și pe WhatsApp
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="btn-ghost justify-center">
            Rezervare nouă
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 border border-ink-mid bg-ink-soft p-8 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nume complet" required>
          <input required value={form.name} onChange={update("name")} placeholder="Popescu Andrei" className="input-dark" />
        </Field>
        <Field label="Telefon" required>
          <input required type="tel" value={form.phone} onChange={update("phone")} placeholder="07xx xxx xxx" className="input-dark" />
        </Field>
      </div>

      <Field label="Email (opțional)">
        <input type="email" value={form.email} onChange={update("email")} placeholder="email@exemplu.ro" className="input-dark" />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Data" required>
          <input required type="date" min={todayISO()} value={form.date} onChange={update("date")} className="input-dark" />
        </Field>
        <Field label="Ora" required>
          <input required type="time" value={form.time} onChange={update("time")} className="input-dark" />
        </Field>
        <Field label="Persoane" required>
          <select required value={form.guests} onChange={update("guests")} className="input-dark">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "persoană" : "persoane"}</option>
            ))}
            <option value="13+">13+ (eveniment)</option>
          </select>
        </Field>
      </div>

      <Field label="Observații (opțional)">
        <textarea rows={3} value={form.notes} onChange={update("notes")} placeholder="Masă lângă fereastră, zi de naștere, scaun pentru copil..." className="input-dark resize-none" />
      </Field>

      {status === "error" && (
        <p className="mono border border-brick/40 bg-brick/10 px-4 py-3 text-xs text-cream">
          A apărut o eroare la trimitere. Încearcă pe WhatsApp sau sună direct.
        </p>
      )}

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={status === "sending"} className="btn-neon flex-1 justify-center disabled:opacity-60">
          {status === "sending" ? "Se trimite..." : "Trimite cererea →"}
        </button>
        <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-ghost flex-1 justify-center">
          WhatsApp
        </a>
      </div>
      <p className="mono text-center text-[0.7rem] uppercase tracking-[0.18em] text-cream/40">
        Confirmare telefonică. Grupuri mari, sună direct.
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-cream/65">
        {label}
        {required && <span className="text-neon"> *</span>}
      </span>
      {children}
    </label>
  );
}
