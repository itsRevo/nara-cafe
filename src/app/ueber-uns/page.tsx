import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über uns | NARA Café & Bistro",
  description: "NARA ist mehr als ein Café – erfahren Sie unsere Geschichte.",
};

export default function UeberUnsPage() {
  return (
    <div className="pt-24 md:pt-32 pb-24 overflow-hidden">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 md:mb-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <span className="font-label text-sm tracking-[0.3em] uppercase text-primary mb-6 block">
              Unsere Geschichte
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-8xl leading-tight mb-8 text-on-surface italic font-light">
              Tradition <br />
              <span className="pl-6 md:pl-12 lg:pl-24 inline-block text-primary">
                Neu Erlebt
              </span>
            </h1>
            <p className="font-body text-lg md:text-xl lg:text-2xl text-on-surface-variant max-w-xl leading-relaxed font-light">
              NARA ist mehr als ein Café. Es ist ein Ort, an dem Menschen
              zusammenkommen, entschleunigen und genießen.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] bg-surface-container overflow-hidden rounded-xl shadow-[0_20px_40px_-10px_rgba(123,84,85,0.1)] relative group">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsaCEeovLtyJuPAEQYHelnHZOL-39bWg2EGiLs_h8TunGNJ0ZgwO8lWPOvDx4FxzJTO_KVmxv9rRhcANFiKx0pVCWyvgzMycL4-N869HqE4mpKKPFUqJLXwLRsbcLr1UUEPq3JdidoQNvseVXgM-XT-b0710Sijr-kQQASovAYBOoGN6N743BcJkdIs-87NnJA19qL7rJEqWMUnR88Z-JUfTxKbiWynRGY61gaRsRrZ6iiMIV6c3vM9sjZKEpaEvFbW2s3TAYagsaL"
                alt="NARA Café Interior"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute -bottom-12 -left-10 md:-left-20 w-48 md:w-64 h-64 md:h-80 hidden xl:block rounded-xl overflow-hidden shadow-2xl border-4 border-surface z-20 relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDukIeHWyxpaTDqFy2ZSp9c0C5KNLB8QT37HOCzIEoZmi9s-xPtfO66AnpTXLxkZBbKPf9x4oB55yYECM6HtD8Mvfh-NFqg6Y3qSWx0sBErxiWZr1xsz6mshgMnoeT2h1GHQDesMLnRYL6kjBDOKbvUxYYREDBJeXUnO-CSZW8Qd86ZVZhfeA5FujLxolL9g8p90VRS5A8bOYnTQGHj4m_XYsbq9NPTC_RLRMN-aXrT_j4DIkAdAkrTYGu-PVac1EmY4bYKWA2r4VvZ"
                alt="Turkish Coffee Detail"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-surface-container-low py-20 md:py-32 mb-20 md:mb-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-center">
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative">
                <div className="editorial-gradient w-[250px] md:w-[350px] h-[350px] md:h-[450px] rounded-full absolute -top-10 -right-10 opacity-20 blur-3xl" />
                <div className="relative w-[300px] md:w-[400px] h-[400px] md:h-[550px]">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVG9qx5TzWvQX480L5S_JECinDESdcugLYkj8dd2EwhBmuwey7gi6sLkOh9bGKlV7s2fJc9niV91IMhw5F7pPkUTkrTv86VAPZS4C3GTUsZeboVzLD8RnlTUjbIfjOsTtk3pHYZWxVbNAyWLFIcjF8NdUSqq_LriS6ND-JgAmU9jQL3YKDLVNMZ5NomoFGf6YI3PE_QmrJ7pqg8TW3BxzY0ypp5ps0GY0ENlWLlpl8gYbIx7PtOiJJvttAYfAkFMlGrbGy8X_VzPwK"
                    alt="NARA Team"
                    fill
                    className="object-cover rounded-xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="font-headline text-3xl md:text-4xl mb-8 md:mb-12 text-on-surface italic">
                Inspiriert von der türkischen Kaffeehauskultur...
              </h2>
              <div className="space-y-6 md:space-y-8 font-body text-base md:text-lg text-on-surface-variant leading-relaxed">
                <p>
                  ...und neu interpretiert für eine moderne Generation, verbinden
                  wir Tradition mit zeitgemäßem Design. NARA ist eine Hommage an
                  die feinen Nuancen der Gastfreundschaft, die in den Straßen
                  Istanbuls zu Hause sind.
                </p>
                <p>
                  Jedes Getränk und jedes Dessert steht für Qualität,
                  Leidenschaft und Stil. Wir glauben daran, dass die schönsten
                  Momente jene sind, die wir uns bewusst nehmen. In einer
                  hektischen Welt bieten wir den Raum für diese bewusste Pause.
                </p>
                <div className="pt-6 md:pt-8">
                  <span className="font-headline italic text-xl md:text-2xl text-primary">
                    Nara Team
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Process Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 md:mb-32">
        <div className="mb-12 md:mb-16 text-center">
          <span className="font-label text-sm tracking-[0.3em] uppercase text-primary mb-4 block">
            Handwerk &amp; Leidenschaft
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-on-surface italic font-light">
            Hinter den Kulissen
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 md:h-[700px]">
          <div className="sm:col-span-2 sm:row-span-2 bg-surface-container rounded-xl overflow-hidden relative group min-h-[300px] md:min-h-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0RQHNOuLGDQmykXWTGylkJdchpnsORxJMWhL07jOuzEojYuq8x4NoHIM8NdRYi8aDuk7ykDvhaqWuLBRCPWqgbfxPpgK__T1SyiTn-6eKpE9WDr9Ohh5S7YFbN54wSacnZPfnKvOImelzQM8oR8TDjc7Ps_Dr06hcdcJ5Yy8VXgy6tzXeJx32q4SCFGAqQ0NCZ5FVDD6cxwV-p4nLfnMrR2-map-f-DvNB5CxbbQTR5uKJR2Fu743yHbdAi-GvR_bDbhKKX_kXfk3"
              alt="Barista Coffee Preparation"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
              <p className="text-on-primary font-headline text-xl md:text-2xl italic">
                Die Kunst der Extraktion
              </p>
            </div>
          </div>
          <div className="sm:col-span-2 sm:row-span-1 bg-surface-container rounded-xl overflow-hidden relative group min-h-[200px] md:min-h-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFihFFhhLIWWkbqEeUhh6OGbBJkbcqIIxFo_Ikde-iHSWy-sOdveJd14zTURmuKPfTePje5avVHt_qyX4z4lA1CyX87jT1prmk9NjPXamF_sKN6Pbg4E2n7iuq2RpK4utMCb5qekzLu4m6UTjeIDN9KHsjAz7lC_6Cg4w0Qee-Dh2JRoDFfLRz4uo0IuhyYYQzByh6otWzsmSPpsbyjTkIZpDOD5WLkzv9M8A3hMkTjJupZ_-1A59tXxTcNWufNpqqbO_opQ2o7M1M"
              alt="Artisanal Desserts"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
              <p className="text-on-primary font-headline text-xl md:text-2xl italic">
                Süße Meisterwerke
              </p>
            </div>
          </div>
          <div className="bg-surface-container rounded-xl overflow-hidden relative group min-h-[200px] md:min-h-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCX_dR5AbTi8Xf_71dtoEU_qHGS7YAfMEg8uKhKIGo44aTObvTBynjeY9tIPaq-WKOMDogtfn8qn_k61QWP1VyOPy_C0lk1LfoNhMcXK-lwUZzSb6pC04hhY-1Q8C8ZQn7Z9-iy-QnDu_ht6gpFJT-YSrgWXC8k3GfiwjimNBJ7aImDxE6Wqjbfm3urM3M5qFIkt52MZP-2ExMVI1jzzwYpb-a_9bsQmEl6VppJwlP9aSFbbrtG4Xz9Kv33vWEGesp8D7hSOJjZFxwB"
              alt="Coffee Beans"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          <div className="editorial-gradient flex items-center justify-center p-6 md:p-8 rounded-xl text-on-primary text-center min-h-[200px] md:min-h-0">
            <div>
              <span
                className="material-symbols-outlined text-4xl md:text-5xl mb-4"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                favorite
              </span>
              <p className="font-headline text-lg md:text-xl italic">
                Mit Liebe handgemacht
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-16 md:py-24 rounded-3xl md:rounded-full bg-primary-container/20 text-center border border-primary/5">
        <h3 className="font-headline text-3xl md:text-4xl mb-6 md:mb-8 text-on-surface italic">
          Bereit für eine Auszeit?
        </h3>
        <p className="font-body text-lg md:text-xl text-on-surface-variant mb-8 md:mb-12 max-w-2xl mx-auto">
          Besuchen Sie uns in Bocholt und erleben Sie die einzigartige
          Atmosphäre von NARA selbst.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
          <Link
            href="/kontakt"
            className="bg-primary text-on-primary px-8 md:px-10 py-3 md:py-4 rounded-full font-headline text-base md:text-lg tracking-wide uppercase font-light shadow-xl hover:scale-105 hover:shadow-[0_0_15px_#FF4FA3] transition-all duration-300"
          >
            Tisch Reservieren
          </Link>
          <Link
            href="/speisekarte"
            className="border border-primary text-primary px-8 md:px-10 py-3 md:py-4 rounded-full font-headline text-base md:text-lg tracking-wide uppercase font-light hover:bg-primary/5 transition-all"
          >
            Speisekarte ansehen
          </Link>
        </div>
      </section>
    </div>
  );
}
