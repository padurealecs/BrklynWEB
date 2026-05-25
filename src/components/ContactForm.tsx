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
      <div className="border border-olive/40 bg-olive/5 p-8">
        <p className="headline text-3xl text-olive">Mesaj trimis.</p>
        <p className="mt-3 text-sm text-ink-soft">
          Revenim cât de curând cu un răspuns.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-underline mt-5 text-sm italic font-serif"
        >
          Trimite alt mesaj
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <Field label="Numele tău">
        <input
          required
          value={form.name}
          onChange={update("name")}
          placeholder="Andrei Popescu"
          className="input-editorial"
        />
      </Field>
      <Field label="Email">
        <input
          required
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="email@exemplu.ro"
          className="input-editorial"
        />
      </Field>
      <Field label="Mesajul tău">
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Întrebări, comentarii, sugestii..."
          className="input-editorial resize-none"
        />
      </Field>
      {status === "error" && (
        <p className="text-sm italic font-serif text-terracotta">
          Eroare la trimitere. Încearcă din nou.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary mt-2 self-start disabled:opacity-60"
      >
        {status === "sending" ? "Se trimite..." : "Trimite mesajul"}
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">{label}</span>
      {children}
    </label>
  );
}
