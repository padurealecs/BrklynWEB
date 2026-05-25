"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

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
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-rule bg-paper/95 backdrop-blur"
          : "border-b border-transparent bg-paper"
      }`}
    >
      <nav className="container-prose flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-baseline gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="headline text-2xl text-ink">{site.name}</span>
          <span className="text-sm italic font-serif text-ink-soft">
            {site.city.toLowerCase()}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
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
                  className={`text-sm transition-colors hover:text-terracotta ${
                    active ? "text-terracotta font-medium" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/rezervari" className="btn-primary text-sm">
              Rezervă o masă
            </Link>
          </li>
        </ul>

        <button
          type="button"
          aria-label="Deschide meniul"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center text-ink md:hidden"
        >
          <span className="text-2xl leading-none">{open ? "✕" : "≡"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-rule bg-paper md:hidden">
          <ul className="container-prose flex flex-col py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 headline text-2xl text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-4">
              <Link
                href="/rezervari"
                onClick={() => setOpen(false)}
                className="btn-primary w-full justify-center"
              >
                Rezervă o masă
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
