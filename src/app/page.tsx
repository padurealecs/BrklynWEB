import Image from "next/image";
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

      {/* Despre — editorial two-column, no cards */}
      <section className="bg-paper py-24">
        <div className="container-prose">
          <div className="grid gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20">
            <div>
              <p className="eyebrow">Despre</p>
              <h2 className="headline mt-4 text-[clamp(2.25rem,5vw,3.5rem)] text-ink">
                Casă deschisă pentru
                <span className="headline-italic text-terracotta"> oricine.</span>
              </h2>
            </div>
            <div className="space-y-6 text-base leading-relaxed text-ink prose-measure">
              <p>
                Brooklyn Timișoara aduce o bucătărie americană fără pretenții, dar cu grijă
                pentru detalii: vită maturată, chiflă de casă, paste proaspete, ingrediente
                cumpărate săptămânal de la producători locali.
              </p>
              <p>
                Avem o zonă de joacă pentru copii, mese mari pentru grupuri și un bar deschis
                până la miezul nopții vinerea și sâmbăta. Vino să mănânci, vino să stai.
              </p>
              <p>
                <Link href="/meniu" className="link-underline font-medium">
                  Vezi meniul complet
                </Link>
                {" · "}
                <Link href="/rezervari" className="link-underline font-medium">
                  Rezervă o masă
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialități — drenched terracotta band, varied photo layout */}
      <section className="bg-terracotta py-24">
        <div className="container-prose">
          <SectionHeading
            eyebrow="Specialități"
            title="Plăcerea"
            italic="casei"
            subtitle="Trei dintre preparatele pentru care oamenii se întorc. Restul, în meniul complet."
            light
          />

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {[
              {
                title: "Brooklyn Ribeye",
                blurb: "Antricot maturat 28 de zile, garnitură la alegere.",
                img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=900&q=85",
                price: "89",
                offset: false,
              },
              {
                title: "Classic Brooklyn Burger",
                blurb: "Vită 100%, cheddar, sos special, chiflă de casă.",
                img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85",
                price: "42",
                offset: true,
              },
              {
                title: "Cheesecake New York",
                blurb: "Bază de biscuit, cremă fină, coulis de fructe.",
                img: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=900&q=85",
                price: "26",
                offset: false,
              },
            ].map((d) => (
              <article key={d.title} className={d.offset ? "md:translate-y-10" : ""}>
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={d.img}
                    alt={d.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-3 text-cream-on-clay">
                  <h3 className="font-serif text-xl font-medium">{d.title}</h3>
                  <span className="font-serif text-lg tabular-nums">
                    {d.price}
                    <span className="ml-1 text-xs italic opacity-75">lei</span>
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-cream-on-clay/80">{d.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categorii meniu — typographic list, not card grid */}
      <section className="bg-paper py-24">
        <div className="container-prose">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <div>
              <p className="eyebrow">Meniu</p>
              <h2 className="headline mt-4 text-[clamp(2.25rem,5vw,3.5rem)] text-ink">
                Opt categorii,
                <span className="headline-italic text-terracotta"> de la starters la lava cake.</span>
              </h2>
              <p className="mt-5 text-base text-ink-soft prose-measure">
                Alege o categorie pentru a-i vedea produsele, sau parcurge meniul complet.
              </p>
              <Link href="/meniu" className="btn-primary mt-7">
                Meniul complet
              </Link>
            </div>

            <ul className="divide-y divide-rule">
              {menu.map((category, i) => (
                <li key={category.id}>
                  <Link
                    href={`/meniu#${category.id}`}
                    className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-5 py-5 transition-colors"
                  >
                    <span className="font-serif italic text-ink-soft tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="font-serif text-xl text-ink group-hover:text-terracotta">
                        {category.title}
                      </span>
                      <span className="ml-3 hidden text-sm text-ink-soft md:inline">
                        {category.blurb}
                      </span>
                    </span>
                    <span className="text-sm italic font-serif text-ink-soft group-hover:text-terracotta">
                      vezi →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA rezervare — wide image with text overlay */}
      <section className="relative bg-paper py-0">
        <div className="relative h-[60vh] min-h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1800&q=85"
            alt="Masă pregătită cu lumânări"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/35" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-prose">
              <p className="eyebrow text-cream-on-clay/80">Rezervări</p>
              <h2 className="headline-large mt-4 text-[clamp(2.5rem,6vw,4.5rem)] text-cream-on-clay max-w-3xl">
                Rezervă-ți masa în
                <span className="headline-italic"> câteva secunde.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base text-cream-on-clay/90 prose-measure">
                Alege data, ora și numărul de persoane. Îți confirmăm telefonic rapid.
                Pentru rezervări de ultim moment, sună la {site.phone}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/rezervari" className="btn-primary">Rezervă o masă</Link>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-cream-on-clay text-cream-on-clay font-medium hover:bg-cream-on-clay hover:text-ink transition-colors"
                >
                  {site.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
