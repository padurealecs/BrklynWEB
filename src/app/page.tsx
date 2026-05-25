import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactSection } from "@/components/ContactSection";
import { menu } from "@/data/menu";
import { site } from "@/data/site";

const stats = [
  { n: "100%", l: "Vită în burgeri" },
  { n: "8", l: "Categorii" },
  { n: "12am", l: "Vinerea & sâmbăta" },
  { n: "Kids", l: "Zonă joacă" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Despre — editorial split */}
      <section className="bg-ink py-24">
        <div className="container-wide grid items-start gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="eyebrow flex items-center gap-3 text-neon">
              <span className="h-px w-8 bg-neon" />
              Despre noi
            </p>
            <h2 className="display-huge mt-5 text-[clamp(2.5rem,6vw,5rem)] text-cream">
              Un colț de <span className="editorial normal-case tracking-normal text-mustard">Brooklyn</span> în Timișoara.
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-cream/65">
              Bucătărie americană onestă: burgeri suculenți, grills pe foc, paste și deserturi clasice.
              Ingrediente proaspete, porții generoase și un loc primitor cu zonă de joacă pentru cei mici.
            </p>
            <Link href="/meniu" className="btn-ghost mt-8">Explorează meniul</Link>
          </div>

          <div className="grid gap-px bg-ink-mid sm:grid-cols-2">
            {stats.map((s) => (
              <div key={s.l} className="bg-ink p-8">
                <p className="display-huge text-5xl text-neon">{s.n}</p>
                <p className="mono mt-2 text-xs uppercase tracking-[0.18em] text-cream/55">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured plates — image grid */}
      <section className="bg-ink py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Specialități"
            title="Plăcerea casei"
            subtitle="Câteva dintre preparatele pentru care oamenii se întorc."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Brooklyn Ribeye",
                blurb: "Antricot maturat, garnitură la alegere.",
                img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=800&q=80",
                price: "89",
              },
              {
                title: "Classic Brooklyn Burger",
                blurb: "Vită, cheddar, sos special, chiflă de casă.",
                img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
                price: "42",
              },
              {
                title: "Cheesecake New York",
                blurb: "Clasicul cheesecake american.",
                img: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=800&q=80",
                price: "26",
              },
            ].map((d, i) => (
              <article key={d.title} className={`group relative overflow-hidden border border-ink-mid ${i === 1 ? "md:translate-y-8" : ""}`}>
                <div className="relative aspect-[4/5]">
                  <Image
                    src={d.img}
                    alt={d.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="display-xl text-xl text-cream">{d.title}</h3>
                    <span className="mono text-mustard">{d.price}<span className="text-xs text-cream/50"> lei</span></span>
                  </div>
                  <p className="mt-2 text-sm text-cream/65">{d.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categorii meniu — diner board */}
      <section className="bg-ink-soft py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Meniu"
            title="Opt categorii"
            subtitle="De la starters până la lava cake. Vezi meniul complet pentru prețuri."
          />
          <div className="mt-14 grid gap-px bg-ink-mid sm:grid-cols-2 lg:grid-cols-4">
            {menu.map((category, i) => (
              <Link
                key={category.id}
                href={`/meniu#${category.id}`}
                className="group bg-ink-soft p-7 transition-colors hover:bg-ink"
              >
                <p className="mono text-[0.7rem] text-cream/35">
                  {String(i + 1).padStart(2, "0")} / {menu.length}
                </p>
                <h3 className="display-xl mt-3 text-2xl text-cream group-hover:text-neon">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-cream/55">{category.blurb}</p>
                <span className="mono mt-5 inline-block text-[0.7rem] uppercase tracking-[0.2em] text-mustard opacity-0 transition-opacity group-hover:opacity-100">
                  Vezi produse →
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/meniu" className="btn-neon">
              Meniul complet →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA rezervare — full bleed image */}
      <section className="relative overflow-hidden bg-ink py-32">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1600&q=80"
            alt="Restaurant ambient"
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        </div>
        <div className="container-wide relative">
          <div className="max-w-2xl">
            <p className="eyebrow text-neon">Rezervări</p>
            <h2 className="display-huge mt-4 text-[clamp(2.5rem,7vw,5.5rem)] text-cream">
              Masa ta, <span className="editorial normal-case tracking-normal text-mustard">în câteva secunde</span>.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/70">
              Alege data, ora și numărul de persoane. Confirmăm telefonic rapid.
              Pentru last-minute, sună-ne direct.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/rezervari" className="btn-neon">Rezervă o masă</Link>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn-ghost">{site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
