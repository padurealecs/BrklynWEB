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
      <div className="border border-success/40 bg-success/5 p-8 text-center">
        <p className="display-xl text-4xl text-success">✓ Trimis</p>
        <p className="mt-3 text-sm text-cream/70">
          Revenim cât de curând cu un răspuns.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mono mt-5 text-xs uppercase tracking-[0.18em] text-mustard neon-link"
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
        className="input-dark"
      />
      <input
        required
        type="email"
        value={form.email}
        onChange={update("email")}
        placeholder="Email"
        className="input-dark"
      />
      <textarea
        required
        rows={4}
        value={form.message}
        onChange={update("message")}
        placeholder="Mesajul tău..."
        className="input-dark resize-none"
      />
      {status === "error" && (
        <p className="mono text-xs text-brick">Eroare la trimitere. Încearcă din nou.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-neon justify-center disabled:opacity-60"
      >
        {status === "sending" ? "Se trimite..." : "Trimite mesajul →"}
      </button>
    </form>
  );
}
