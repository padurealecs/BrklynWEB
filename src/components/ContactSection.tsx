import { site, phoneHref, addressLine } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-ink py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Contact"
          title="Ne găsești aici"
          subtitle="Sună, scrie, sau treci pe la noi. Suntem cu burgerul pe grătar."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-8">
            <div className="grid gap-px bg-ink-mid sm:grid-cols-2">
              <InfoBlock label="Telefon">
                <a href={phoneHref} className="mono text-lg text-cream neon-link">
                  {site.phone}
                </a>
              </InfoBlock>
              <InfoBlock label="Email">
                <a href={`mailto:${site.email}`} className="mono break-all text-cream neon-link">
                  {site.email}
                </a>
              </InfoBlock>
              <InfoBlock label="Adresă">
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="mono text-cream neon-link">
                  {addressLine}
                </a>
              </InfoBlock>
              <InfoBlock label="Program">
                <ul className="mono text-sm text-cream/80">
                  {site.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-3">
                      <span className="text-cream/60">{h.days}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </InfoBlock>
            </div>

            <div className="overflow-hidden border border-ink-mid">
              <iframe
                title="Hartă locație"
                src={site.mapsEmbedUrl}
                width="100%"
                height="280"
                style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) saturate(0.7)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="border border-ink-mid bg-ink-soft p-8 sm:p-10">
            <p className="eyebrow text-mustard">Mesaj</p>
            <h3 className="display-xl mt-2 text-3xl text-cream">Trimite-ne un rând</h3>
            <p className="mt-2 text-sm text-cream/55">
              Pentru rezervări folosește pagina dedicată.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-ink p-6">
      <p className="eyebrow text-neon">{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}
