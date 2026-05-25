import { site, phoneHref, addressLine } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-paper py-24">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Contact"
          title="Ne găsești"
          italic="aici"
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1fr]">
          {/* Info column, no cards, ruled list */}
          <div>
            <dl className="space-y-6">
              <Row label="Telefon">
                <a href={phoneHref} className="link-underline font-serif text-lg text-ink">
                  {site.phone}
                </a>
              </Row>
              <Row label="Email">
                <a href={`mailto:${site.email}`} className="link-underline font-serif text-lg text-ink break-all">
                  {site.email}
                </a>
              </Row>
              <Row label="Adresă">
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="link-underline font-serif text-lg text-ink">
                  {addressLine}
                </a>
              </Row>
              <Row label="Program">
                <ul className="space-y-1">
                  {site.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-3 font-serif text-base">
                      <span className="text-ink-soft">{h.days}</span>
                      <span className="text-ink">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </Row>
            </dl>

            <div className="mt-10 overflow-hidden border border-rule">
              <iframe
                title="Hartă locație"
                src={site.mapsEmbedUrl}
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form column, no card wrap, baseline editorial */}
          <div>
            <p className="eyebrow">Mesaj</p>
            <h3 className="headline mt-3 text-3xl text-ink">
              Trimite-ne <span className="headline-italic text-terracotta">un rând</span>
            </h3>
            <p className="mt-3 text-sm text-ink-soft prose-measure">
              Pentru rezervări folosește pagina dedicată. Aici poți întreba orice altceva,
              de la grupuri mari la întrebări despre meniu.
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

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-6 items-baseline border-b border-rule pb-5">
      <dt className="eyebrow self-start pt-1.5">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
