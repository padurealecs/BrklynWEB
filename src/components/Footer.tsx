import Link from "next/link";
import { site, phoneHref, addressLine } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-paper-deep">
      {/* Editorial pull quote band */}
      <div className="bg-terracotta">
        <div className="container-prose py-16 md:py-20">
          <p className="headline text-[clamp(1.75rem,3.5vw,2.5rem)] text-cream-on-clay max-w-3xl">
            <span className="headline-italic">Bun venit acasă</span>, indiferent dacă vii pentru un prânz rapid,
            o cină în familie sau o seară lungă cu prieteni.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-cream-on-clay/85">
            <Link href="/rezervari" className="link-underline">Rezervă o masă</Link>
            <Link href="/meniu" className="link-underline">Meniu complet</Link>
            <a href={phoneHref} className="link-underline font-serif italic">{site.phone}</a>
          </div>
        </div>
      </div>

      <div className="container-prose grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="headline text-3xl text-ink">
            {site.name}, <span className="headline-italic text-terracotta">{site.city.toLowerCase()}</span>
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
            {site.description}
          </p>
          <div className="mt-5 flex gap-5 text-sm">
            {site.social.facebook && (
              <a href={site.social.facebook} className="link-underline" target="_blank" rel="noreferrer">Facebook</a>
            )}
            {site.social.instagram && (
              <a href={site.social.instagram} className="link-underline" target="_blank" rel="noreferrer">Instagram</a>
            )}
            {site.social.tiktok && (
              <a href={site.social.tiktok} className="link-underline" target="_blank" rel="noreferrer">TikTok</a>
            )}
          </div>
        </div>

        <div>
          <p className="eyebrow">Găsește-ne</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={phoneHref} className="link-underline">{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link-underline break-all">{site.email}</a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="link-underline">{addressLine}</a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Program</p>
          <dl className="mt-3 space-y-1.5 text-sm">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-3">
                <dt className="text-ink-soft">{h.days}</dt>
                <dd className="text-ink">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="container-prose flex flex-col items-start justify-between gap-2 py-5 text-xs text-ink-soft sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name} {site.city}. Toate drepturile rezervate.
          </p>
          <p className="italic font-serif">Open until late, weekends.</p>
        </div>
      </div>
    </footer>
  );
}
