import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-16 md:py-20 px-6 md:px-12 border-t-[0.5px] border-outline-variant/20 bg-surface">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 items-start max-w-[1440px] mx-auto">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="text-xl font-headline italic text-primary">
            NARA
          </Link>
          <p className="font-body text-sm text-on-surface-variant opacity-70 leading-relaxed">
            Exklusives Café &amp; Bistro in Bocholt. Wir vereinen türkische
            Tradition mit modernem Lebensstil.
          </p>
        </div>

        {/* Adresse */}
        <div className="space-y-4">
          <h4 className="font-label text-xs tracking-[0.2em] uppercase text-primary mb-2">
            Besuchen Sie uns
          </h4>
          <p className="font-body text-sm tracking-wide uppercase text-on-surface-variant">
            Schilderinksweide 10, 46395 Bocholt
          </p>
          <p className="font-body text-sm tracking-wide uppercase text-on-surface-variant">
            Mo–So: 09:00 – 19:00
          </p>
        </div>

        {/* Navigation */}
        <div className="space-y-4">
          <h4 className="font-label text-xs tracking-[0.2em] uppercase text-primary mb-2">
            Navigation
          </h4>
          <Link
            href="/speisekarte"
            className="block font-body text-sm tracking-wide uppercase text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-all"
          >
            Speisen
          </Link>
          <Link
            href="/galerie"
            className="block font-body text-sm tracking-wide uppercase text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-all"
          >
            Galerie
          </Link>
          <Link
            href="/kontakt"
            className="block font-body text-sm tracking-wide uppercase text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-all"
          >
            Impressum
          </Link>
        </div>

        {/* Social */}
        <div className="space-y-4">
          <h4 className="font-label text-xs tracking-[0.2em] uppercase text-primary mb-2">
            Social Media
          </h4>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-on-surface-variant hover:text-primary transition-all"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-on-surface-variant hover:text-primary transition-all"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-16 md:mt-20 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-on-surface-variant opacity-50">
          © 2024 NARA Café &amp; Bistro. Alle Rechte vorbehalten.
        </p>
        <div className="flex gap-8">
          <Link
            href="/kontakt"
            className="font-body text-[10px] tracking-[0.2em] uppercase text-on-surface-variant opacity-70 hover:opacity-100"
          >
            Impressum
          </Link>
          <a
            href="#"
            className="font-body text-[10px] tracking-[0.2em] uppercase text-on-surface-variant opacity-70 hover:opacity-100"
          >
            Datenschutz
          </a>
        </div>
      </div>
    </footer>
  );
}
