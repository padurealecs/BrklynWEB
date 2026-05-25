import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { site, phoneHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Rezervări",
  description: "Rezervă o masă online la Brooklyn Timișoara. Confirmare rapidă telefonic sau pe WhatsApp.",
};

export default function RezervariPage() {
  return (
    <div className="bg-paper pb-24">
      <section className="bg-paper pt-16 pb-10 md:pt-20">
        <div className="container-prose">
          <p className="eyebrow">Rezervări</p>
          <h1 className="headline-large mt-4 text-[clamp(2.75rem,7vw,5rem)] text-ink">
            Rezervă
            <span className="headline-italic text-terracotta"> o masă.</span>
          </h1>
          <p className="lede mt-6 max-w-2xl prose-measure">
            Completează formularul, iar noi te contactăm pentru confirmare. Pentru
            rezervări de ultim moment sau grupuri mari, sună direct.
          </p>
          <div className="rule mt-10" />
        </div>
      </section>

      <div className="container-prose grid gap-14 pt-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        {/* Sidebar info, no cards, ruled */}
        <aside className="space-y-8">
          <div>
            <p className="eyebrow">Sună direct</p>
            <a href={phoneHref} className="headline mt-3 block text-3xl text-ink link-underline">
              {site.phone}
            </a>
            <p className="mt-2 text-sm italic font-serif text-ink-soft">
              Cel mai rapid mod de a rezerva.
            </p>
          </div>

          <div>
            <p className="eyebrow">Program</p>
            <dl className="mt-3 space-y-1.5 font-serif text-base">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt className="text-ink-soft">{h.days}</dt>
                  <dd className="text-ink">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="eyebrow">O notă</p>
            <p className="mt-3 text-sm leading-relaxed text-ink prose-measure">
              Pentru grupuri peste 12 persoane, evenimente private sau zile de naștere,
              recomandăm să suni înainte ca să verificăm disponibilitatea.
            </p>
          </div>
        </aside>

        <ReservationForm />
      </div>
    </div>
  );
}
