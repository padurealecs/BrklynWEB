import { site, phoneHref, addressLine } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-cream-soft py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Ne găsești aici"
          subtitle="Sună-ne, scrie-ne sau treci pe la noi. Suntem bucuroși să te primim."
          center
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Info + hartă */}
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard label="Telefon">
                <a href={phoneHref} className="text-lg font-semibold text-ink hover:text-brand-dark">
                  {site.phone}
                </a>
              </InfoCard>
              <InfoCard label="Email">
                <a href={`mailto:${site.email}`} className="break-all font-semibold text-ink hover:text-brand-dark">
                  {site.email}
                </a>
              </InfoCard>
              <InfoCard label="Adresă">
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-brand-dark">
                  {addressLine}
                </a>
              </InfoCard>
              <InfoCard label="Program">
                <ul className="text-sm text-ink/70">
                  {site.hours.map((h) => (
                    <li key={h.days}>
                      {h.days}: <span className="text-ink">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </InfoCard>
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/10">
              <iframe
                title="Hartă locație"
                src={site.mapsEmbedUrl}
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Formular mesaj */}
          <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-ink">Trimite-ne un mesaj</h3>
            <p className="mb-5 mt-1 text-sm text-ink/60">
              Pentru rezervări folosește pagina dedicată. Aici poți întreba orice altceva.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-dark">{label}</p>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
