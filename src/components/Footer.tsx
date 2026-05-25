import Link from "next/link";
import { site, phoneHref, addressLine } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative bg-ink text-cream/80">
      {/* Top — giant brand wordmark */}
      <div className="container-wide border-t border-ink-mid pt-16 pb-10">
        <p className="display-huge text-[clamp(4rem,12vw,12rem)] leading-none text-cream/95">
          {site.name}<span className="text-neon">.</span>
        </p>
        <p className="eyebrow mt-2 text-mustard">{site.city} — Open late</p>
      </div>

      <div className="container-wide grid gap-12 border-t border-ink-mid py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="editorial max-w-md text-xl leading-snug text-cream">
            &ldquo;{site.description}&rdquo;
          </p>
          <div className="mt-6 flex gap-5 mono text-xs uppercase tracking-[0.2em]">
            {site.social.facebook && (
              <a href={site.social.facebook} className="neon-link" target="_blank" rel="noreferrer">
                Facebook
              </a>
            )}
            {site.social.instagram && (
              <a href={site.social.instagram} className="neon-link" target="_blank" rel="noreferrer">
                Instagram
              </a>
            )}
            {site.social.tiktok && (
              <a href={site.social.tiktok} className="neon-link" target="_blank" rel="noreferrer">
                TikTok
              </a>
            )}
          </div>
        </div>

        <div>
          <p className="eyebrow text-neon">Contact</p>
          <ul className="mt-4 space-y-3 mono text-sm">
            <li>
              <a href={phoneHref} className="neon-link">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="neon-link break-all">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="neon-link">
                {addressLine}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-neon">Program</p>
          <ul className="mt-4 space-y-2 mono text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span className="text-cream/70">{h.days}</span>
                <span className="text-cream">{h.time}</span>
              </li>
            ))}
          </ul>
          <Link href="/rezervari" className="btn-neon mt-6 text-xs">
            Rezervă
          </Link>
        </div>
      </div>

      <div className="border-t border-ink-mid">
        <div className="container-wide flex flex-col items-center justify-between gap-2 py-6 mono text-[0.7rem] uppercase tracking-[0.18em] text-cream/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} {site.city}
          </p>
          <p>Open late · cash &amp; card</p>
        </div>
      </div>
    </footer>
  );
}
