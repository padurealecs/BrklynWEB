import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { site, phoneHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Rezervări",
  description: "Rezervă o masă online la Brooklyn Timișoara. Confirmare rapidă telefonic sau pe WhatsApp.",
};

export default function RezervariPage() {
  return (
    <div className="bg-ink pb-24">
      <section className="border-b border-ink-mid py-20">
        <div className="container-wide">
          <p className="eyebrow flex items-center gap-3 text-neon">
            <span className="h-px w-8 bg-neon" />
            Rezervări
          </p>
          <h1 className="display-huge mt-5 text-[clamp(3rem,8vw,6rem)] text-cream">
            Rezervă <span className="editorial normal-case tracking-normal text-mustard">o masă</span>.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/65">
            Completează formularul și te contactăm pentru confirmare. Pentru
            rezervări de ultim moment, sună direct.
          </p>
        </div>
      </section>

      <div className="container-wide grid gap-12 pt-14 lg:grid-cols-[1fr_1.25fr]">
        <aside className="space-y-px self-start bg-ink-mid">
          <div className="bg-ink p-7">
            <p className="eyebrow text-neon">Sună direct</p>
            <a href={phoneHref} className="display-xl mt-3 block text-3xl text-cream neon-link">
              {site.phone}
            </a>
            <p className="mono mt-2 text-xs text-cream/45">Cel mai rapid mod</p>
          </div>
          <div className="bg-ink p-7">
            <p className="eyebrow text-neon">Program</p>
            <ul className="mono mt-4 space-y-2 text-sm">
              {site.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span className="text-cream/60">{h.days}</span>
                  <span className="text-cream">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-ink p-7">
            <p className="eyebrow text-mustard">Notă</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/65">
              Pentru grupuri peste 12 persoane sau evenimente, sună direct.
            </p>
          </div>
        </aside>

        <ReservationForm />
      </div>
    </div>
  );
}
