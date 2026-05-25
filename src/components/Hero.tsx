import Image from "next/image";
import Link from "next/link";
import { site, phoneHref } from "@/data/site";

export function Hero() {
  return (
    <section className="relative -mt-20 overflow-hidden bg-ink pt-20 text-cream">
      {/* Atmospheric glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-neon/12 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-mustard/10 blur-[120px]"
      />

      <div className="container-wide relative grid items-center gap-12 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28 lg:py-32">
        {/* Left — monumental headline */}
        <div className="rise relative z-10">
          <p className="eyebrow flex items-center gap-3 text-neon">
            <span className="h-px w-10 bg-neon" />
            American Kitchen · Est. {site.openedYear}
          </p>

          <h1 className="mt-7 display-huge text-[clamp(3.5rem,9vw,7.5rem)] text-cream">
            <span className="block">Burgers,</span>
            <span className="block text-neon">grills</span>
            <span className="block">
              &amp; <span className="editorial normal-case tracking-normal text-mustard">late nights</span>.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-base leading-relaxed text-cream/70">
            {site.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/rezervari" className="btn-neon">
              Rezervă o masă →
            </Link>
            <Link href="/meniu" className="btn-ghost">
              Vezi meniul
            </Link>
            <a href={phoneHref} className="mono ml-1 text-sm text-cream/55 neon-link">
              {site.phone}
            </a>
          </div>
        </div>

        {/* Right — photo with diner ticket overlay */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink-mid">
            <Image
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=80"
              alt="Burger juicy american-style"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          </div>

          {/* Diner ticket — overlapping */}
          <div className="absolute -bottom-6 -left-6 hidden max-w-xs border border-neon bg-ink/95 p-5 backdrop-blur md:block">
            <p className="eyebrow text-mustard">Tonight&apos;s plate</p>
            <p className="mt-2 editorial text-2xl leading-tight">
              &ldquo;Classic Brooklyn Burger, smoked ribeye, fries cu sare grunjoasă.&rdquo;
            </p>
            <p className="mono mt-3 text-xs text-cream/50">
              — Open until midnight Fri–Sat
            </p>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="relative overflow-hidden border-y border-ink-mid bg-ink py-4">
        <div className="marquee gap-12">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-12 pr-12">
              {["Burgers", "Grills", "Pasta", "Late Nights", "Kids zone", "Cheesecake NY", "Ribeye", "Coaste BBQ"].map((w, j) => (
                <span key={j} className="flex items-center gap-12">
                  <span className="display-xl text-3xl text-cream/85">{w}</span>
                  <span className="text-neon">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
