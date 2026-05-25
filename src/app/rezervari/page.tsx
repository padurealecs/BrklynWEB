import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { SectionHeading } from "@/components/SectionHeading";
import { site, phoneHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Rezervări",
  description: "Rezervă o masă online la Brooklyn Timișoara. Confirmare rapidă telefonic sau pe WhatsApp.",
};

export default function RezervariPage() {
  return (
    <div className="bg-cream py-16">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        {/* Info lateral */}
        <div>
          <SectionHeading
            eyebrow="Rezervări"
            title="Rezervă o masă"
            subtitle="Completează formularul și te contactăm pentru confirmare. Pentru rezervări de ultim moment, sună-ne direct."
          />
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-dark">
                Sună direct
              </p>
              <a href={phoneHref} className="mt-1 block font-display text-2xl font-bold text-ink hover:text-brand-dark">
                {site.phone}
              </a>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-dark">
                Program
              </p>
              <ul className="mt-2 space-y-1 text-sm text-ink/70">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="text-ink">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Formular */}
        <ReservationForm />
      </div>
    </div>
  );
}
