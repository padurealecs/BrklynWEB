import Link from "next/link";
import { site, phoneHref, addressLine } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        {/* Brand + descriere */}
        <div>
          <p className="font-display text-2xl font-bold text-cream">
            {site.name}
            <span className="text-brand">.</span>{" "}
            <span className="text-sm font-sans uppercase tracking-[0.2em] text-cream/60">
              {site.city}
            </span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            {site.description}
          </p>
          <div className="mt-4 flex gap-4 text-sm">
            {site.social.facebook && (
              <a href={site.social.facebook} className="hover:text-brand" target="_blank" rel="noreferrer">
                Facebook
              </a>
            )}
            {site.social.instagram && (
              <a href={site.social.instagram} className="hover:text-brand" target="_blank" rel="noreferrer">
                Instagram
              </a>
            )}
            {site.social.tiktok && (
              <a href={site.social.tiktok} className="hover:text-brand" target="_blank" rel="noreferrer">
                TikTok
              </a>
            )}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display text-lg font-semibold text-cream">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={phoneHref} className="hover:text-brand">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-brand">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-brand">
                {addressLine}
              </a>
            </li>
          </ul>
        </div>

        {/* Program */}
        <div>
          <h3 className="font-display text-lg font-semibold text-cream">Program</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-cream/60">{h.time}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/rezervari"
            className="mt-5 inline-block rounded-full bg-brand px-5 py-2 text-sm font-semibold text-ink hover:bg-brand-dark"
          >
            Rezervă o masă
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} {site.city}. Toate drepturile rezervate.
          </p>
          <p>Site realizat cu Next.js.</p>
        </div>
      </div>
    </footer>
  );
}
