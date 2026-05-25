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
      <div className="border border-olive/40 bg-olive/5 p-10">
        <p className="eyebrow text-olive">Confirmare</p>
        <h3 className="headline mt-3 text-4xl text-ink">
          Cerere trimisă, <span className="headline-italic text-terracotta">mulțumim</span>.
        </h3>
        <p className="mt-4 max-w-md text-base text-ink-soft">
          Te contactăm telefonic la <span className="font-medium text-ink">{form.phone}</span> pentru
          confirmare, {form.name.split(" ")[0] || "drag client"}.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
            Trimite și pe WhatsApp
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="btn-outline">
            Rezervare nouă
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Nume complet" required>
          <input required value={form.name} onChange={update("name")} placeholder="Popescu Andrei" className="input-editorial" />
        </Field>
        <Field label="Telefon" required>
          <input required type="tel" value={form.phone} onChange={update("phone")} placeholder="07xx xxx xxx" className="input-editorial" />
        </Field>
      </div>

      <Field label="Email (opțional)">
        <input type="email" value={form.email} onChange={update("email")} placeholder="email@exemplu.ro" className="input-editorial" />
      </Field>

      <div className="grid gap-7 sm:grid-cols-3">
        <Field label="Data" required>
          <input required type="date" min={todayISO()} value={form.date} onChange={update("date")} className="input-editorial" />
        </Field>
        <Field label="Ora" required>
          <input required type="time" value={form.time} onChange={update("time")} className="input-editorial" />
        </Field>
        <Field label="Persoane" required>
          <select required value={form.guests} onChange={update("guests")} className="input-editorial">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "persoană" : "persoane"}</option>
            ))}
            <option value="13+">13+ (eveniment)</option>
          </select>
        </Field>
      </div>

      <Field label="Observații (opțional)">
        <textarea rows={3} value={form.notes} onChange={update("notes")} placeholder="Masă lângă fereastră, zi de naștere, scaun pentru copil..." className="input-editorial resize-none" />
      </Field>

      {status === "error" && (
        <p className="text-sm italic font-serif text-terracotta">
          A apărut o eroare la trimitere. Încearcă pe WhatsApp sau sună direct.
        </p>
      )}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={status === "sending"} className="btn-primary flex-1 justify-center disabled:opacity-60">
          {status === "sending" ? "Se trimite..." : "Trimite cererea de rezervare"}
        </button>
        <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-outline flex-1 justify-center">
          Rezervă pe WhatsApp
        </a>
      </div>
      <p className="text-center text-xs italic font-serif text-ink-soft">
        Îți confirmăm rezervarea telefonic. Pentru grupuri mari, sună-ne direct.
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
      <span className="eyebrow mb-2 block">
        {label}
        {required && <span className="text-terracotta"> *</span>}
      </span>
      {children}
    </label>
  );
}
