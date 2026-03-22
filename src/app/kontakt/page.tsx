import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt & Impressum | NARA Café & Bistro",
  description:
    "Kontaktieren Sie uns oder besuchen Sie uns in Bocholt – NARA Café & Bistro.",
};

export default function KontaktPage() {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-16 md:mb-24">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 md:gap-12">
          <div className="max-w-2xl">
            <span className="font-label text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
              Get In Touch
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-8xl leading-tight tracking-tight text-on-surface italic">
              Kontakt{" "}
              <span className="text-outline-variant font-light not-italic">
                &amp;
              </span>{" "}
              Impressum
            </h1>
          </div>
          <div className="hidden md:block pb-4">
            <p className="font-body text-on-surface-variant max-w-xs leading-relaxed text-right">
              Wir freuen uns darauf, Sie in unserem Refugium für türkische
              Spezialitäten begrüßen zu dürfen.
            </p>
          </div>
        </div>
      </section>

      {/* Bento Contact Layout */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-20 md:mb-32">
        {/* Visit Card */}
        <div className="md:col-span-4 bg-surface-container-low p-8 md:p-12 flex flex-col justify-between min-h-[300px] md:min-h-[400px] group overflow-hidden relative rounded-xl">
          <div className="relative z-10">
            <span className="material-symbols-outlined text-primary text-3xl md:text-4xl mb-6 md:mb-8 block">
              location_on
            </span>
            <h3 className="font-headline text-2xl md:text-3xl mb-3 md:mb-4">
              Besuchen Sie uns
            </h3>
            <p className="font-body text-on-surface-variant leading-relaxed text-base md:text-lg">
              Schilderinksweide 10
              <br />
              46395 Bocholt
              <br />
              Deutschland
            </p>
          </div>
          <div className="mt-6 md:mt-8 relative z-10">
            <a
              href="https://maps.google.com/?q=Schilderinksweide+10+46395+Bocholt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary font-label text-xs tracking-widest uppercase group-hover:gap-4 transition-all duration-300"
            >
              Route planen{" "}
              <span className="material-symbols-outlined text-sm ml-2">
                north_east
              </span>
            </a>
          </div>
          <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-primary/5 rounded-full blur-3xl -mr-16 md:-mr-20 -mt-16 md:-mt-20" />
        </div>

        {/* Hours Card */}
        <div className="md:col-span-4 bg-surface-container-lowest p-8 md:p-12 flex flex-col justify-between min-h-[300px] md:min-h-[400px] shadow-[0_20px_40px_-10px_rgba(123,84,85,0.05)] border border-outline-variant/10 rounded-xl">
          <div>
            <span className="material-symbols-outlined text-primary text-3xl md:text-4xl mb-6 md:mb-8 block">
              schedule
            </span>
            <h3 className="font-headline text-2xl md:text-3xl mb-3 md:mb-4">
              Öffnungszeiten
            </h3>
            <div className="space-y-3 md:space-y-4 font-body text-on-surface-variant text-base md:text-lg">
              <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                <span>Montag – Sonntag</span>
                <span className="text-on-surface font-medium">
                  09:00 – 19:00
                </span>
              </div>
              <p className="text-sm italic mt-4 opacity-70">
                An Feiertagen können die Zeiten abweichen. Bitte rufen Sie uns
                an.
              </p>
            </div>
          </div>
        </div>

        {/* Image Card */}
        <div className="md:col-span-4 relative overflow-hidden h-[300px] md:h-auto rounded-xl">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeYmGQFB0RBlMpZ0vMx4GRcCTeFvw54W-NVvZ-rvT3eAif1S52oJY-31iFw3XkA4Rm1U4CRpo8ZeWFDPLdM7zcxSQBqmVrkjpVcR0rWPwuhBT0U97QO2FBJJz2gQCWOPLdpo36b4slqUen0mugmP1zCr6gH2BlTrX26v_dUTE5RyM-LbI-DbmSxIvf3Hab6t4TGA0IfIQ3k18y8CyTntxiN0PEvURA_cTm9Z4vzjPc0lQzIo0Trg4o9wg1dpP8VBsixlalYms4ljY4"
            alt="NARA Cafe Interior"
            fill
            className="object-cover grayscale-[0.2] brightness-90 hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent mix-blend-multiply" />
          <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8">
            <p className="text-white font-headline italic text-xl md:text-2xl drop-shadow-md">
              Lichtdurchflutetes Ambiente trifft auf Tradition.
            </p>
          </div>
        </div>

        {/* Map Section */}
        <div className="md:col-span-8 h-[350px] md:h-[500px] bg-surface-variant relative overflow-hidden rounded-xl">
          <div className="absolute inset-0 grayscale opacity-70 contrast-125">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbcMY6Oqzzlahnfr8qlMUG2wTK_iARo6gYHnMShO4W7cBA4GW3SvG5NSNjiySWo4NIs7qwDeSDHBMIN8Kr3eoWKajY63uQGLIhjZ3IFK286exrcXzvmfPkDCL9lwjdsNnn6RaoSKnFPpSnjoumXNoEPQNoUWCGDdNc1Pg42vQpnVyUZR4BbzSQ8NnXbD3UyFTbOZ9w7l8N-axzH3rZeIMpxg0wCTWBV_YIuiE-R-gwi2yfdPWHBjX-YMCOQ4mMZ2M7US7tZHPnyi0p"
              alt="Map of Bocholt"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <span
                className="material-symbols-outlined text-white"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                location_on
              </span>
            </div>
            <div className="mt-3 md:mt-4 bg-white px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-xl">
              <span className="font-headline text-[10px] md:text-xs tracking-wider uppercase text-on-surface">
                NARA Bocholt
              </span>
            </div>
          </div>
        </div>

        {/* Impressum Block */}
        <div className="md:col-span-4 bg-gradient-to-br from-primary to-tertiary-container p-8 md:p-12 text-white flex flex-col justify-center rounded-xl">
          <h2 className="font-headline text-3xl md:text-4xl mb-6 md:mb-8 italic">
            Impressum
          </h2>
          <div className="space-y-4 md:space-y-6 font-body text-sm tracking-wide opacity-90 uppercase">
            <div>
              <p className="font-label text-[10px] opacity-60 mb-1">
                Inhaberin
              </p>
              <p className="text-base md:text-lg font-medium tracking-normal normal-case">
                Berfin Duman
              </p>
            </div>
            <div>
              <p className="font-label text-[10px] opacity-60 mb-1">
                Anschrift
              </p>
              <p className="text-base md:text-lg font-medium tracking-normal normal-case leading-snug">
                Schilderinksweide 10
                <br />
                46395 Bocholt
                <br />
                Nordrhein-Westfalen
              </p>
            </div>
            <div>
              <p className="font-label text-[10px] opacity-60 mb-1">Kontakt</p>
              <p className="text-base md:text-lg font-medium tracking-normal normal-case">
                hello@nara-bocholt.de
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 md:mb-32">
        <div className="bg-surface-container-low py-16 md:py-24 px-8 md:px-12 text-center relative overflow-hidden rounded-xl">
          <div className="max-w-xl mx-auto relative z-10">
            <h2 className="font-headline text-3xl md:text-5xl mb-4 md:mb-6">
              Bleiben Sie inspiriert
            </h2>
            <p className="font-body text-on-surface-variant mb-8 md:mb-12 text-base md:text-lg">
              Hinterlassen Sie uns eine Nachricht oder abonnieren Sie unsere
              saisonalen Updates.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <input
                className="w-full sm:w-80 bg-transparent border-0 border-b border-outline-variant py-3 md:py-4 focus:ring-0 focus:border-primary transition-colors font-body text-base md:text-lg placeholder:text-outline-variant/50 outline-none"
                placeholder="E-Mail-Adresse"
                type="email"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 md:px-12 py-3 md:py-4 bg-on-surface text-surface rounded-full font-headline tracking-widest uppercase text-sm hover:bg-primary transition-colors"
              >
                Senden
              </button>
            </form>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none flex items-center">
            <span className="font-headline text-[20vw] italic text-primary select-none -ml-12">
              NARA
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
