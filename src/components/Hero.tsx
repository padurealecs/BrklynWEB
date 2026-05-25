import Image from "next/image";
import Link from "next/link";
import { site, phoneHref } from "@/data/site";

export function Hero() {
  return (
    <section className="relative bg-paper">
      <div className="container-prose pt-12 pb-20 md:pt-20 md:pb-28">
        {/* Editorial masthead, asymmetric */}
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-10">
          <p className="eyebrow">
            Brooklyn, {site.city}, est. {site.openedYear}
          </p>
          <p className="text-sm italic font-serif text-ink-soft md:text-right">
            Bucătărie americană, porții generoase, copii bineveniți.
          </p>
        </div>

        <div className="rule mt-5" />

        <h1 className="headline-large mt-10 text-[clamp(3rem,8.5vw,6.75rem)] text-ink">
          Burgeri, grills și
          <br />
          <span className="headline-italic text-terracotta">{" "}seri lungi{" "}</span>
          în inima Timișoarei.
        </h1>

        <div className="mt-12 grid gap-12 md:grid-cols-[1.15fr_1fr]">
          <p className="lede prose-measure">
            Un colț de Brooklyn cu carne maturată, paste proaspete și un loc primitor unde
            zona de joacă pentru cei mici e parte din decor. Deschis aproape în
            fiecare seară, până târziu vineri și sâmbătă.
          </p>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href="/rezervari" className="btn-primary">
                Rezervă o masă
              </Link>
              <Link href="/meniu" className="btn-outline">
                Vezi meniul
              </Link>
            </div>
            <a
              href={phoneHref}
              className="link-underline mt-1 font-serif italic text-ink-soft"
            >
              sau sună la {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Wide photo, full-bleed bottom */}
      <div className="relative h-[40vh] min-h-[320px] w-full md:h-[55vh]">
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1800&q=85"
          alt="Restaurant interior, masă pregătită"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
