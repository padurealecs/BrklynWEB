"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, phoneHref } from "@/data/site";

const links = [
  { href: "/", label: "Acasă" },
  { href: "/meniu", label: "Meniu" },
  { href: "/rezervari", label: "Rezervări" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-mid/80 bg-ink/92 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-wide flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-baseline gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="display-xl text-2xl text-cream">
            {site.name}
          </span>
          <span className="mono text-[0.65rem] tracking-[0.28em] text-neon">
            ◆ {site.city.toUpperCase()}
          </span>
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.split("#")[0]) &&
                  link.href !== "/#contact";
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`eyebrow neon-link ${
                    active ? "text-neon" : "text-cream/85"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/rezervari" className="btn-neon">
              Rezervă
            </Link>
          </li>
        </ul>

        <button
          type="button"
          aria-label="Deschide meniul"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center border border-cream/20 text-cream md:hidden"
        >
          <span className="text-xl leading-none">{open ? "✕" : "≡"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-mid bg-ink md:hidden">
          <ul className="container-page flex flex-col py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-2xl uppercase tracking-wide text-cream hover:text-neon"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-3 flex gap-3">
              <Link
                href="/rezervari"
                onClick={() => setOpen(false)}
                className="btn-neon flex-1 justify-center"
              >
                Rezervă
              </Link>
              <a href={phoneHref} className="btn-ghost flex-1 justify-center">
                Sună
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
