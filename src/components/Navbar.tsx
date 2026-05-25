"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-tight text-cream"
          onClick={() => setOpen(false)}
        >
          {site.name}
          <span className="text-brand">.</span>
          <span className="ml-1 align-middle text-xs font-sans font-normal uppercase tracking-[0.2em] text-cream/60">
            {site.city}
          </span>
        </Link>

        {/* Linkuri desktop */}
        <ul className="hidden items-center gap-7 md:flex">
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
                  className={`text-sm font-medium transition-colors hover:text-brand ${
                    active ? "text-brand" : "text-cream/80"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/rezervari"
              className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-brand-dark"
            >
              Rezervă o masă
            </Link>
          </li>
        </ul>

        {/* Buton meniu mobil */}
        <button
          type="button"
          aria-label="Deschide meniul"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg text-cream md:hidden"
        >
          <span className="text-2xl leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Meniu mobil */}
      {open && (
        <div className="border-t border-white/10 bg-ink md:hidden">
          <ul className="container-page flex flex-col py-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-cream/90 hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-3">
              <Link
                href="/rezervari"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Rezervă o masă
              </Link>
              <a
                href={phoneHref}
                className="flex-1 rounded-full border border-cream/30 px-5 py-3 text-center text-sm font-semibold text-cream"
              >
                Sună acum
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
