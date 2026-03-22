"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/speisekarte", label: "Speisen & Getränke" },
  { href: "/galerie", label: "Galerie" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl transition-shadow duration-500 shadow-[0_20px_40px_-10px_rgba(123,84,85,0.05)]">
      <div className="flex justify-between items-center max-w-[1440px] mx-auto px-6 md:px-12 py-4 md:py-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl md:text-3xl font-headline italic tracking-tighter text-primary drop-shadow-[0_0_8px_rgba(183,4,108,0.3)]"
        >
          NARA
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10 font-headline text-lg tracking-wide uppercase font-light">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive
                    ? "text-primary font-medium border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary transition-colors"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/kontakt"
            className="hidden sm:inline-block bg-primary text-on-primary px-6 md:px-8 py-2.5 md:py-3 rounded-full font-label text-sm tracking-widest uppercase hover:scale-105 hover:shadow-[0_0_15px_#FF4FA3] transition-all duration-300 active:scale-95"
          >
            Reservieren
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menü öffnen"
          >
            <span
              className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-6 py-8 bg-surface/95 backdrop-blur-xl border-t border-outline-variant/10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-headline text-lg tracking-wide uppercase font-light ${
                  isActive
                    ? "text-primary font-medium"
                    : "text-on-surface-variant hover:text-primary transition-colors"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/kontakt"
            onClick={() => setMobileOpen(false)}
            className="sm:hidden bg-primary text-on-primary px-8 py-3 rounded-full font-label text-sm tracking-widest uppercase"
          >
            Reservieren
          </Link>
        </nav>
      </div>
    </header>
  );
}
