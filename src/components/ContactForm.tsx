"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center text-ink">
        <p className="text-3xl">✅</p>
        <p className="mt-2 font-medium">Mesaj trimis! Revenim cât de curând.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-semibold text-brand-dark underline-offset-4 hover:underline"
        >
          Trimite alt mesaj
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <input
        required
        value={form.name}
        onChange={update("name")}
        placeholder="Numele tău"
        className={inputClass}
      />
      <input
        required
        type="email"
        value={form.email}
        onChange={update("email")}
        placeholder="Email"
        className={inputClass}
      />
      <textarea
        required
        rows={4}
        value={form.message}
        onChange={update("message")}
        placeholder="Mesajul tău..."
        className={inputClass}
      />
      {status === "error" && (
        <p className="text-sm text-red-600">Eroare la trimitere. Încearcă din nou.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-ink px-6 py-3 font-semibold text-cream transition-colors hover:bg-ink-soft disabled:opacity-60"
      >
        {status === "sending" ? "Se trimite..." : "Trimite mesajul"}
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-ink/15 bg-white px-4 py-2.5 text-ink outline-none transition-colors focus:border-brand";
