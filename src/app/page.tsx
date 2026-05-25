import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactSection } from "@/components/ContactSection";
import { menu } from "@/data/menu";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Despre */}
      <section className="bg-cream py-20">
        <div className="container-page grid items-center gap-12 md:grid-cols-2">
          <SectionHeading
            eyebrow="Despre noi"
            title="Un colț de Brooklyn în Timișoara"
            subtitle={`${site.name} ${site.city} aduce gustul autentic al bucătăriei americane: burgeri suculenți, grills pe foc, paste și deserturi clasice. Ingrediente proaspete, porții generoase și un loc primitor — inclusiv un spațiu de joacă pentru cei mici.`}
          />
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: "100%", l: "Carne de vită în burgeri" },
              { n: "8", l: "Categorii în meniu" },
              { n: "Kids", l: "Zonă de joacă" },
              { n: `Est. ${site.openedYear}`, l: "Bucătărie americană" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-ink/10 bg-white p-6">
                <p className="font-display text-3xl font-bold text-brand-dark">{s.n}</p>
                <p className="mt-1 text-sm text-ink/60">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview meniu */}
      <section className="bg-ink py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Meniu"
            title="Ce găsești la noi"
            subtitle="O selecție din categoriile noastre. Vezi meniul complet cu prețuri."
            light
            center
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {menu.map((category) => (
              <Link
                key={category.id}
                href={`/meniu#${category.id}`}
                className="group rounded-2xl border border-white/10 bg-ink-soft p-6 transition-colors hover:border-brand"
              >
                <h3 className="font-display text-lg font-semibold text-cream group-hover:text-brand">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-cream/50">{category.blurb}</p>
                <span className="mt-4 inline-block text-sm font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  Vezi produse →
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/meniu"
              className="rounded-full bg-brand px-8 py-3 font-semibold text-ink transition-colors hover:bg-brand-dark"
            >
              Meniul complet
            </Link>
          </div>
        </div>
      </section>

      {/* CTA rezervare */}
      <section className="bg-brick py-20 text-cream">
        <div className="container-page flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            Rezervă-ți masa în câteva secunde
          </h2>
          <p className="max-w-xl text-cream/80">
            Alege data, ora și numărul de persoane. Îți confirmăm rapid telefonic.
          </p>
          <Link
            href="/rezervari"
            className="rounded-full bg-brand px-8 py-3.5 font-semibold text-ink transition-colors hover:bg-brand-dark"
          >
            Rezervă o masă
          </Link>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
