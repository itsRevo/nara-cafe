import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOTl-y3ZgN1rE2vVNoBFakkhW71uCQnLIilUPn3XjkvtXtC4Q2QzPf2zMKVDqiwDOfo-HAnTW3arxZ7flOLe-Hh6pdwEPCIEJgoTkhRT8Hma4mnbAcpGwNtNULDj5tkuETKEy8HEQyjK6P5fuCTbehSeLzSuH-uuRjiqIzYElUXdxsYuddWT6fFQ3ypTokmjb-MYRzFn7V29OMq8wyeyOPDPewx98Gu_2YOAj-HIVMKNEdi-9k9l_aZqJwvuUOEiT8_mY-bbUXlN2-"
            alt="Luxury Cafe Interior"
            fill
            className="object-cover brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white mb-6 md:mb-8 tracking-tight leading-tight">
            Ein Ort für <span className="italic font-light">Genuss</span>, Stil
            und Ruhe
          </h1>
          <p className="font-body text-base sm:text-lg md:text-2xl text-white/90 mb-8 md:mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Modernes türkisches Café mit internationalen Einflüssen – Kaffee,
            Matcha &amp; handgemachte Desserts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
            <Link
              href="/speisekarte"
              className="bg-primary text-on-primary px-8 md:px-10 py-4 md:py-5 rounded-full font-label text-sm tracking-widest uppercase hover:scale-105 hover:shadow-[0_0_20px_#FF4FA3] transition-all duration-300 min-w-[200px] md:min-w-[240px] text-center"
            >
              Speisen entdecken
            </Link>
            <Link
              href="/ueber-uns"
              className="border border-white/30 text-white backdrop-blur-md px-8 md:px-10 py-4 md:py-5 rounded-full font-label text-sm tracking-widest uppercase hover:bg-white/10 transition-all duration-300 min-w-[200px] md:min-w-[240px] text-center"
            >
              Unsere Geschichte
            </Link>
          </div>
        </div>
      </section>

      {/* Erlebnis Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
            {[
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKpn32Rl1lMv7L3EFXMV8VOJ8qAErd2rBqYFegkRqmAzPdNJQ_dczQEIbHUu_vUH5ZVHOP_ntUVw2U-ZSXrj16IVx4XPm1P7v4sYZgc7Z_jLPw2U3kesnC-L-W3QpfNyFa-G7DDvt_KaHN-InoHSfTAuw8LN8jEXcDUfVIwVaDobF0oP_iRABAakLmCcKBrKOerJQbsL89RScTgbzB8f55yejpspaxfLug6n16AAIYpVTZ-nRqF5rvBNcD7LV8gKUM4vbjcunRDAWQ",
                alt: "Barista Coffee",
                title: "Kaffee",
                desc: "Von traditionellem türkischem Mokka bis hin zu modernen Specialty Roasts – jede Tasse ist ein Ritual.",
              },
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkJzIWmM9bv-BZhAIQmZKaFu9ypPLF0A_E1QbZw2QM5NlgVCbQbU3nRiID8eLMUfU7T5Y0ZeGGo7C50ae82x8QidkDfTsnZlRSUtKbgcv3SSRc9H_BazZI5VduME-aMmk2rhq4Y0g_2gvN_RP0B7reMBAxJm-AfaEFwsb7DLzxzQus7bCtZwCQx7-0EZz5WSZjQI2NFKM6g5YfnMkb-yl0peNsXKVqvupMLiUVjBuAIeJPAd8N_oTpaJkti-IXF0NjIfROOGb03Fny",
                alt: "Matcha Ceremony",
                title: "Matcha",
                desc: "Zeremonieller Matcha aus Japan, neu interpretiert. Erfrischend, cremig und voller Energie.",
              },
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiTo8uN3dKu1pu1wqsGJJzAnyxTyY1qbbW82U1zzD9GE9tSBSLxtCakjfs1Q6z6NOBqM0RwEItA5uYaL09Zrqs1kvjmzOXNFK6STiprDhg7TVj0Qi5NYD61Ps9VulascnXkJdwfELwKnvDDORKnRhFlnJiqeUXE7pqwBoTV-V1XFlvi9jMf8tN-YxA4eThnrR7eyMWUUTSN3YRaCim8Mb3D8GszbSAC4uTyMeXNhuxaufaL2HaXBjqK8LIf7sJcfOF_6pzEeKkgTiV",
                alt: "Artisan Dessert",
                title: "Desserts",
                desc: "Handgefertigte Patisserie, die türkische Tradition mit zeitgenössischem Design vereint.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group flex flex-col items-center text-center space-y-6 md:space-y-8"
              >
                <div className="w-28 h-36 md:w-32 md:h-40 overflow-hidden rounded-full mb-4 relative">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <h3 className="font-headline text-2xl md:text-3xl italic text-primary">
                  {item.title}
                </h3>
                <p className="font-body text-on-surface-variant leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Items */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-12 md:mb-20">
            <span className="font-label text-sm tracking-[0.3em] uppercase text-primary/60 block mb-4">
              Our Curated Selection
            </span>
            <h2 className="font-headline text-3xl md:text-5xl italic text-on-surface">
              Signature Genussmomente
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSTxCrb3TfNRm8e9D-ha38XMn-zyJoabBsRtzh1tSHnv7S26DFYjuKmJDzPuRTbO5a7vA10Yh-eUs7eV47CayYttrdeDDU88zzC6jteKgSWii9-BgL5xHpOC_C5FD0RApSTUzLXM7GtKCqDtcPBgG9XoiNhiLG--v1p11A_laAUoaaYtF_4oREs5rQqcE9Cq1OY7bXV9ibpxA-RSUP-AgbztemGtsaL-9RxDSW1MbctVvaiazje1WSY_Qac8xjRb_enJIcu6dyzKni",
                alt: "Matcha Latte",
                title: "Matcha Latte",
                subtitle: "Ceremonial Grade",
                offset: false,
              },
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6HqgmMwbkLJaakKeC69pGK-8vExLCIPJ96ZFSwAYUIKTkodnrXG6Voyz7DohInPP0E6XvVs1X6WN6odwbtnSfcMXyclteQ30GGcYWljbtPrHMFBSblQX9tXw59tb__Htq7Qv9uZWl_XcmzLyOUNAmyTND5OJWHqcvvLbKSLYhImcfx2r3RKEPy5lya70r6Pq0EnVBVMmPZkIQiTtjE-w9yTQfpKWGaZRrzKhyAGDT_qxT0gV77f10vrxA2-x89G8OPO5bJLfk6h6B",
                alt: "Turkish Coffee",
                title: "Türkischer Kaffee",
                subtitle: "Traditionell Gebraut",
                offset: true,
              },
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOPpkVow_kzXaao_nUUFnK1emHZ0zbDFXKEW02Xu3GJ9JJOurHn_5wB-S5OewgbmYb6UuLjkLb3Wtl3noR9iKxA71602EwtSkTI-pp_sPsz0VQaj8fMyagU49AmezUAIFaMxVYQnT3ktlmMW9EfYOOfsXZqKH9ujglYrvTPy1VW_jvqsY94TThgq5C5ACtNOpFurpj8rJCZPI7uowCCVkys3J5yDKgV-WtBVC1PNqySADgZrW9v5ssCu5WgmnjJ3o9Cuw2wsfNwIGC",
                alt: "Cheesecake",
                title: "San Sebastian",
                subtitle: "Burnt Cheesecake",
                offset: false,
              },
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnK1XqK657gkqAPI05UTv1DVirwDh0ftJB0T_dajBcusD4W5QtirsKO6E6J41V-v4hOqbIViXe9BqwOUN9ozLD0QPiw3fWWuagAm-5W7E2z2kFjf2N9Q0Rx5ErFRnPwE7YORbZIAyVECl3_hFSI3lQya3kLuk-TOotyWUBs4sdqbzWsBQSq37QT78PBFT5MAp0G7Y4OWJx9byZUe1xitaB8fOKQUWcF4AH4F-GaUfyMeXF7TaOokQKfOLYgXWvSWOQ7dgF_1ryjNEc",
                alt: "Pistachio Cake",
                title: "Pistazienkuchen",
                subtitle: "Oriental Luxury",
                offset: true,
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`relative h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden group ${
                  item.offset ? "md:mt-12" : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                  <div className="text-white text-center transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="font-headline text-2xl md:text-3xl italic mb-2">
                      {item.title}
                    </h4>
                    <p className="font-body text-sm uppercase tracking-widest">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiente Section */}
      <section className="py-20 md:py-32 bg-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-full h-full border-[0.5px] border-outline-variant/30 -z-10 hidden md:block" />
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC60C_TAqt_c1nPYpomc4ST2PlBh_p6gnf3CAKKURvDnqaEp2L5-UteG2kHlsUZXZA59E6Ldk6KJH5qXgagSp1bNTp3HYXLR5pGzFC2dwC9pHV3A-mMdoTgClzUZu-wqLtg8tnLsxSHl8Jd5pGBR9VVUORJ2-jUmOCYxkCwg-EZ1imQt0w961RxAC4wSEHEpNB1tghKIuJcSTtZPmoxA6rMqGQ_mfuGJ1F0B0Z4ZCm9CVeN22FMzr_XeOzEY6T-KeOqGFjWScuYn5EK"
                alt="Cafe Interior Design"
                fill
                className="object-cover shadow-[40px_40px_80px_-20px_rgba(183,4,108,0.1)]"
              />
            </div>
          </div>
          <div className="space-y-6 md:space-y-8">
            <span className="font-label text-sm tracking-[0.3em] uppercase text-primary/60">
              Atmosphäre &amp; Design
            </span>
            <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl leading-tight text-on-surface">
              Wo Design auf <span className="italic">Heimat</span> trifft.
            </h2>
            <p className="font-body text-on-surface-variant text-base md:text-lg leading-relaxed">
              Bei NARA haben wir einen Rückzugsort geschaffen, der die Sinne
              berührt. Unsere Einrichtung ist eine Hommage an die moderne
              Ästhetik – sanfte Kurven, warmes Rosélicht und organische
              Materialien schaffen eine Atmosphäre von ruhigem Luxus.
            </p>
            <p className="font-body text-on-surface-variant text-base md:text-lg leading-relaxed">
              Ob für einen fokussierten Vormittag mit einem Matcha Latte oder
              einen geselligen Abend bei türkischen Spezialitäten – NARA ist
              Ihre kuratierte Auszeit vom Alltag.
            </p>
            <div className="pt-4 md:pt-6">
              <Link
                href="/ueber-uns"
                className="inline-flex items-center gap-4 text-primary font-label tracking-widest uppercase text-sm border-b border-primary/20 pb-2 hover:border-primary transition-all"
              >
                Unsere Story lesen{" "}
                <span className="material-symbols-outlined">
                  arrow_right_alt
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto rounded-3xl overflow-hidden relative min-h-[400px] md:min-h-[500px] flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-tertiary-container" />
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3DPMQvyP3-HiYgyotGW_vB2TOzwfXfjYzeinXH41CwBJ5QKJHY66S8A1R4BfspNQc-BP_obJw9Nzz9KgZgPzWSrma0c7xY_nuKJmlKOfIrjIXgCSHl9jy4DqMVJB-We4BtF7Zujyc1UaYg8J4U9xRWK_omNmDEGi7hCzuDCW-qOfv32z5xMsTg7JZbF2Kd6AeSxK-xQzqhaE49fUKgHk2_-PJnA3swVfCR-xGMpvubfkhqgyobNP8JIPqslcczXxZBFaLToAjSxDI"
            alt="Cafe Vibe"
            fill
            className="object-cover mix-blend-overlay opacity-40"
          />
          <div className="relative z-10 p-8 md:p-12 max-w-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-white mb-6 md:mb-8">
              Bereit für eine <span className="italic">Auszeit</span>?
            </h2>
            <p className="font-body text-white/90 text-lg md:text-xl mb-8 md:mb-12 font-light">
              Besuchen Sie uns in Bocholt und erleben Sie den Nara-Moment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
              <Link
                href="/kontakt"
                className="bg-white text-primary px-8 md:px-12 py-4 md:py-5 rounded-full font-label text-sm tracking-widest uppercase hover:scale-105 shadow-xl transition-all"
              >
                Tisch Reservieren
              </Link>
              <Link
                href="/speisekarte"
                className="border border-white/40 text-white px-8 md:px-12 py-4 md:py-5 rounded-full font-label text-sm tracking-widest uppercase hover:bg-white/10 transition-all"
              >
                Menu ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
