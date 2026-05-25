import Link from "next/link";
import { site, phoneHref } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      {/* Accent decorativ */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brick/20 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            American Kitchen · Est. {site.openedYear}
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/75">
            {site.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/rezervari"
              className="rounded-full bg-brand px-7 py-3 font-semibold text-ink transition-colors hover:bg-brand-dark"
            >
              Rezervă o masă
            </Link>
            <Link
              href="/meniu"
              className="rounded-full border border-cream/30 px-7 py-3 font-semibold text-cream transition-colors hover:border-brand hover:text-brand"
            >
              Vezi meniul
            </Link>
            <a
              href={phoneHref}
              className="rounded-full px-3 py-3 font-semibold text-cream/80 underline-offset-4 hover:text-brand hover:underline"
            >
              {site.phone}
            </a>
          </div>
        </div>

        {/* Card "vizual" — înlocuiește ușor cu o imagine reală a localului */}
        <div className="relative">
          <div className="aspect-[4/5] w-full rounded-3xl border border-white/10 bg-gradient-to-br from-ink-soft to-brick/30 p-8">
            <div className="flex h-full flex-col justify-between">
              <span className="font-display text-7xl text-brand/30">“</span>
              <div>
                <p className="font-display text-2xl leading-snug">
                  Gust autentic american, în inima Timișoarei.
                </p>
                <p className="mt-4 text-sm uppercase tracking-[0.2em] text-cream/50">
                  Burgers · Grills · Pasta · Kids zone
                </p>
              </div>
            </div>
          </div>
          {/* 📸 TODO: înlocuiește cardul de mai sus cu <Image> și o poză reală a localului */}
        </div>
      </div>
    </section>
  );
}
