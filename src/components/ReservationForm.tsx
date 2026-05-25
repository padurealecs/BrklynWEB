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

  // Mesaj pre-completat pentru WhatsApp (funcționează imediat, fără server).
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
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-4xl">✅</p>
        <h3 className="mt-3 font-display text-2xl font-bold text-ink">
          Cerere trimisă!
        </h3>
        <p className="mt-2 text-ink/70">
          Te vom contacta în scurt timp la <strong>{form.phone}</strong> pentru
          confirmare. Mulțumim, {form.name.split(" ")[0] || "drag client"}!
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            Trimite și pe WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full border border-ink/20 px-6 py-3 font-semibold text-ink hover:border-brand"
          >
            Rezervare nouă
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nume complet" required>
          <input
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Popescu Andrei"
            className={inputClass}
          />
        </Field>
        <Field label="Telefon" required>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="07xx xxx xxx"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Email (opțional)">
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="email@exemplu.ro"
          className={inputClass}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Data" required>
          <input
            required
            type="date"
            min={todayISO()}
            value={form.date}
            onChange={update("date")}
            className={inputClass}
          />
        </Field>
        <Field label="Ora" required>
          <input
            required
            type="time"
            value={form.time}
            onChange={update("time")}
            className={inputClass}
          />
        </Field>
        <Field label="Persoane" required>
          <select required value={form.guests} onChange={update("guests")} className={inputClass}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "persoană" : "persoane"}
              </option>
            ))}
            <option value="13+">13+ (eveniment)</option>
          </select>
        </Field>
      </div>

      <Field label="Observații (opțional)">
        <textarea
          rows={3}
          value={form.notes}
          onChange={update("notes")}
          placeholder="Masă lângă fereastră, zi de naștere, scaun pentru copil..."
          className={inputClass}
        />
      </Field>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          A apărut o eroare la trimitere. Te rugăm încearcă pe WhatsApp sau sună-ne direct.
        </p>
      )}

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className="flex-1 rounded-full bg-brand px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {status === "sending" ? "Se trimite..." : "Trimite cererea de rezervare"}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-full border border-green-600 px-6 py-3.5 font-semibold text-green-700 transition-colors hover:bg-green-50"
        >
          Rezervă pe WhatsApp
        </a>
      </div>
      <p className="text-center text-xs text-ink/50">
        Îți confirmăm rezervarea telefonic. Pentru grupuri mari, sună-ne direct.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-ink/15 bg-cream/40 px-4 py-2.5 text-ink outline-none transition-colors focus:border-brand focus:bg-white";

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
      <span className="mb-1.5 block text-sm font-medium text-ink/80">
        {label}
        {required && <span className="text-brick"> *</span>}
      </span>
      {children}
    </label>
  );
}
