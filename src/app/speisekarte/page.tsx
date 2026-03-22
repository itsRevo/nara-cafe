import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speisen & Getränke | NARA Café & Bistro",
  description:
    "Entdecken Sie unsere kuratierte Auswahl an türkischen Kaffeespezialitäten, handgemachten Desserts und modernen Matcha-Kreationen.",
};

const coffeeItems = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuABliKMueE69leHmcVqV7nFGls9i3mGe3uC9xC1aPyby89kYD6_14jvoDl2K4T5Bhy3k7lV6l-mElGioJeT8ROCkhn1UtTWZGbyz6K-78V4WyO_WqqY51NbIsfVqiPg_V2FLYU6Cokk5nbCsnL4MLaHLU7Tjat0IRERYq-1926CJZjx3VQ8Dycy00E2lHzDMEk-0aEjEJww_ln9Ize0EV8lrX4No3q5-VXFBhfPrCWOmN_jLlEdMEU84ukqvErXm0JGvPqFNpW2uQ_A",
    alt: "Espresso",
    title: "Espresso",
    desc: "Intensiv & Charakterstark",
    offset: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLJV2KioFbH2jZz_hmTWRxdXKgrClC0tcqBwhF3o5dgJYJ4GqEBSA3MmA3FFx7pWbghW7rkXj-1fOgIThyy0fuqg3bc0MELUAzA_zRyblvu9YDyVde3p1WY179X1wDZbOKTu5qotIkpi8on7X6Wu6-96fk2Ush3b0CV_HGltRzWvS-1V2I3NE_qj99XVTSvqCYtxe6C_0LUXZfHrdbJOImfS_H4LtMDXFE1LhdY-iGBuTuw2HA5tXwRJYj3oojN1xyvcAcXSHuu1GK",
    alt: "Cappuccino",
    title: "Cappuccino",
    desc: "Samtiger Milchschaum",
    offset: true,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUHSWX-DykvH9sjFsktvJ1a_izGFNNgjEDUeZc3ZFK2ZicRKVVKQzXgXXHRYKSkmKt_KlIHoaMVuFrWg5-Fc5_Z7T8gNsWquqgvucoSQflF4RmmySajcTkEpOUuwQLvoXVnkoB-OUaie4OO2cpmmRUupCTDsd0k5y-3zOkPjnryzHUMqpWI-DYHwF_iqRzGP9Gl6a1wEVCbjjeP3R9oKpN1K9mcHzSE1FDjvfAXmpHyldDX6v-cqRI6UyWS62iX20xWypJhPaUOV8Y",
    alt: "Latte",
    title: "Latte",
    desc: "Sanfte Balance",
    offset: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHB-e34hUvTM7NUHkYvocenrPZ9NtRjxO6swwwFjPYLXb0cObxOdM-Ul14NRAP-hGIo772aAA0tVKm3CVgqRqCHie9ri_y3CIyzJq3csSef2XnI8z6LmevpkmJ5VTuq8SmWot04bPbkFtPQvv-PNMzBKcEePBhyh8gx8gjSQCI6Cr3su_WBcwgBtZA8F-GfAg5b_4GA7Mj0dFy0SRO57puBCxuCAfRW0aa_v-YbbhlvSC5fW7U7y05HcvztvEhVoU05Uz8PmkVsVj-",
    alt: "Türkischer Kaffee",
    title: "Türkischer Kaffee",
    desc: "Tradition im Kupferkännchen",
    offset: true,
    italic: true,
  },
];

export default function SpeisekartePage() {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 md:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="order-2 md:order-1">
            <span className="font-label text-sm tracking-[0.2em] uppercase text-on-surface-variant mb-6 block">
              Kulinarische Ästhetik
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-8xl leading-none mb-6 md:mb-8 tracking-tighter italic">
              Die Kunst des <br />
              <span className="text-primary not-italic">Genießens</span>
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-md leading-relaxed">
              Entdecken Sie unsere kuratierte Auswahl an türkischen
              Kaffeespezialitäten, handgemachten Desserts und modernen
              Matcha-Kreationen.
            </p>
          </div>
          <div className="order-1 md:order-2 relative">
            <div className="aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden shadow-2xl relative z-10">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXLINa1cW_CsD_H0o-o1gp3WvT24IdHzvsHkDNpYQ-6YdAUDVou6g-Ug9xXznQcSxDcbe-cwkLGnRJ5Z9XcD5cIzCIRr3cUc9qeD7-_txjZB5OdhODgZCmPGLf1O95WE2wQ2nYXcwxgdNjI8DBB5HP6XnxAIY2bjVDsH18EWUdwR_t0kwBj5V3Bb69H0tUhFp71TZbzLtyobq8h__rMUuzsYIImRnO5l5NgEXrc6MsFo3Z5-2U6dWuvwQDpU9sF9Ofli04whGud9eW"
                alt="Specialty Coffee"
                fill
                className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 md:w-64 h-64 md:h-80 bg-tertiary-container/30 -z-0 rounded-xl blur-3xl" />
          </div>
        </div>
      </section>

      {/* Kaffee */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-24 md:mb-40">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="max-w-xl">
            <h2 className="font-headline text-3xl md:text-5xl mb-4 md:mb-6">
              Kaffee Kultur
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg">
              Von der traditionellen Zubereitung bis zur modernen Röstkunst –
              jedes Detail zählt.
            </p>
          </div>
          <div className="h-[1px] flex-grow bg-outline-variant/20 mx-12 hidden md:block" />
          <span className="font-label text-xs uppercase tracking-widest text-outline">
            01 / Espresso &amp; Co.
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {coffeeItems.map((item) => (
            <div
              key={item.title}
              className={`group cursor-pointer ${
                item.offset ? "md:mt-24" : ""
              }`}
            >
              <div className="aspect-square bg-surface-container-low mb-4 md:mb-6 overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-[1.02] relative">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <h3
                className={`font-headline text-xl md:text-2xl mb-2 ${
                  item.italic ? "italic" : ""
                }`}
              >
                {item.title}
              </h3>
              <p className="text-on-surface-variant font-light text-sm uppercase tracking-wider">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Matcha & Specials */}
      <section className="bg-surface-container-low py-20 md:py-32 mb-24 md:mb-40">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="font-label text-primary mb-4 block font-bold">
                New Wave
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 md:mb-10 leading-tight">
                Matcha &amp; <br />
                Kreative Drinks
              </h2>
              <ul className="space-y-8 md:space-y-12">
                {[
                  {
                    title: "Matcha Latte",
                    desc: "Premium Ceremonial Grade aus Uji.",
                  },
                  {
                    title: "Iced Matcha",
                    desc: "Erfrischend kühl, perfekt balanciert.",
                  },
                  {
                    title: "Kreative Drinks",
                    desc: "Saisonale Eigenkreationen unseres Baristas.",
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="group flex items-center justify-between border-b border-outline-variant/30 pb-4 md:pb-6"
                  >
                    <div>
                      <h4 className="font-headline text-xl md:text-2xl group-hover:text-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-on-surface-variant text-sm md:text-base">
                        {item.desc}
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:translate-x-2 transition-transform">
                      arrow_forward_ios
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7 relative">
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="rounded-full overflow-hidden aspect-[3/4] translate-y-6 md:translate-y-12 relative">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYaxHQXSGyocB3MJmISuf6YmSGdpn9F3nYlKLEeySaHOI_nMkN-rtZhVw1ZE2oQq-ESrzGYW_8ej1GhobrZq1f_462tDqGOiiyRDPM-w4DLZoVhdnUW9q-GEPALGl4z81dCIrR23_YB6ok1yYP34KXIsmLAOJ-PYyQe20pf5g0mPcNQW1HMOaILJh78owKFEJi6CgKTuaGRzberRjxL_AJ-nX_yp1bl0Q9vLdmmxmLNRb1HI1SKc5_0QpzPY754cTvzojBgj8EMRuV"
                    alt="Matcha"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="rounded-full overflow-hidden aspect-[3/4] -translate-y-6 md:-translate-y-12 relative">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyu-_x06ux5qFICtQZen4Y8TO2hr3dRSHfrgzmXg-_TkKLE9JnIMlexNTTAeKcTu-5PDJHrbfrpAQTxTCyxLRBxL3QFYj4TexReb7JmxUK3_8cnfcMkCxe-Bby0i53fet1AxouT9zEG-SAMzMwX3_TwBow1QfBwjPwGGpGefwPW6Rgqn516ZyUzgpzyTe8xn487LopPEllO7lKAOPQOjNspptTwd4VG-Bl9eFLZB5Ythck3R3uENSSZRzzlVq9pSPFTSbqvpn1QjrS"
                    alt="Iced Drink"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Türkische Spezialitäten */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-24 md:mb-40">
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <h2 className="font-headline text-3xl md:text-5xl mb-4 md:mb-6">
            Das Herz von NARA
          </h2>
          <div className="w-24 h-[1px] bg-primary mb-4 md:mb-6" />
          <p className="text-on-surface-variant text-base md:text-lg max-w-2xl italic">
            &ldquo;Ein Schluck Heimat, ein Augenblick der Ruhe. Unsere
            türkischen Spezialitäten werden nach Familienrezepten
            zubereitet.&rdquo;
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {[
            {
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuACk7sFcLuoTik4XlbHcaXKGS4CNnDNexr6qnsA16Ny5rkN5PDEzROkR1Z4V7H4roLjR9OrSDytbI5XimeRkJNqk7BQ0teG6UBs0tUGBU8ZtPpS6nMhwVkvGD8640_vUAQbPqJhijyyUloSAA6gH86NqZUh0yDITC4Hw8rc9oTY5fKryQHBPkUMPnSi5CstS_UsyqYpt6-4NQIPhHxZZCYvH8AiS-lc0GczjB6dnhOdhy8Yl7kFbIlYjtJ_g58SfXtZVgyBLobf2rar",
              alt: "Çay",
              title: "Çay",
              desc: "Traditionell im zweistöckigen Samowar gebrüht.",
            },
            {
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAohNXsInewGYcKc9AYqN2NUXK5C4VDMyolCBh1OgbErgKo8v0EFvjde9vw6UQJAQrJPu_oICbfxP3YtNVhPvatyMGdWFB29GtZLIM526UC_9qChETXsuqthqHvZ4ceEQHzAGBExz4S4k9VNtBiwsr2QWR3HZPBmTvv-tbwD15XBWnF0Y6yulnQfYSHi8_2iE7H6E_GvKRqXHA2_bBhdWuIE2bxRphnsUxgKiYxv0wFIUOjbZN_QB3diY2rkSYdmpV5dBpl_jsC2Iey",
              alt: "Traditionelle Getränke",
              title: "Traditionelle Getränke",
              desc: "Handgemachte Limonaden und Ayran Spezialitäten.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="relative group overflow-hidden rounded-xl"
            >
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 md:p-10">
                <h3 className="text-white font-headline text-2xl md:text-4xl mb-2 italic">
                  {item.title}
                </h3>
                <p className="text-white/80 font-light tracking-wide text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Desserts */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-40">
        <div className="mb-12 md:mb-20">
          <span className="font-label text-sm tracking-[0.2em] uppercase text-on-surface-variant mb-4 md:mb-6 block text-right">
            04 / Süsse Versuchung
          </span>
          <h2 className="font-headline text-4xl md:text-6xl text-right">
            Patisserie Art
          </h2>
        </div>
        <div className="space-y-16 md:space-y-32">
          {/* Large Card */}
          <div className="flex flex-col md:flex-row gap-10 md:gap-20 items-center group">
            <div className="w-full md:w-1/2 overflow-hidden rounded-xl bg-surface-container shadow-2xl transition-all duration-500 group-hover:shadow-primary/10 relative aspect-[4/3]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuDmnQRfel_1ZO10hPDq4G5BLeY5S-CnTDl6J6HBx2eBn0Q1AUCHD_LHIjgsvZ3tCuIliCNv2wfKYQSA4btIie37oXsSEEOsJdoU01oCxjC0TmYyvTG1hToKIBrwRpxkadgvtU1Ac9JlIIWKbJHZs3YAudkVjbm16iqkhYanYsWEivZBIecIeOif7KdJ30MoPszmPt08Y5KL2HQlFQdenCkUKrF-ucKsrfCS_VPheiEUxeGVIpWmoxOVCxEqHy1gD7nrAECpwZhpwU"
                alt="San Sebastian Cheesecake"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="font-headline text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6 italic">
                San Sebastian Cheesecake
              </h3>
              <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-6 md:mb-8 font-light">
                Der legendäre „Burnt Cheesecake" – außen karamellisiert, innen
                unvergleichlich cremig. Ein Erlebnis für die Sinne.
              </p>
              <div className="flex gap-3 md:gap-4 flex-wrap">
                <span className="px-3 md:px-4 py-1 border border-outline-variant/40 rounded-full text-xs uppercase tracking-widest text-on-surface-variant">
                  Signature
                </span>
                <span className="px-3 md:px-4 py-1 border border-outline-variant/40 rounded-full text-xs uppercase tracking-widest text-on-surface-variant">
                  Handmade
                </span>
              </div>
            </div>
          </div>

          {/* Split Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {[
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8O1i--CSOLp4m7mm54Bx03GhxPxxdBaeNLCGpYhF7l2xN64FGkBE7R5bo4M_f_S4a8rXVDBkd-o8E93_3Pz_MgjtjPCXbjcsrxPF08hdnDNrNpM-sc2EEMRtG6stDd8HRt6Y0oUpWByGSehCeiAoyHJ-GXcbIXYJsQmbpoj2Yq-Ml27LuQS5AimM1z_71FZmt--loI23CZbDOwiH7EzAfkF8UCpWDyVgbOaKYra69sK0mP78nkdv24iuagV9mPgFM_7tEj6L5sQ0t",
                alt: "Pistazienkuchen",
                title: "Pistazienkuchen",
                desc: "Luftiger Biskuit mit feinsten Antep-Pistazien und einer leichten Creme.",
                offset: false,
              },
              {
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIXdTwYNPmt4fBCZi4Tz-JjBArXcR2s_yPZjoj_q9cbM9-RqgBQYCEE26WUx4zrpsyB4l9XxHe2epHp4B7XPuZBR1olLK9ngzV_rTFYolXBfnVDmP2oflOOo3Fton8Y4KOcPWdmnolKHKEb3jmCSdoHOMC5fy5W9WxazdO87J3reuC3gXtIl3EMrKbLyM8YCZqr45nnUA0_FajxuMxIgv2tuKxX9yT98yHuwrq7pC4j7oRfHIDeF45LacyAbsCJ4xsowm1Y9Z2qUtN",
                alt: "Schokoladentarte",
                title: "Schokoladentarte",
                desc: "Zartbitterschokolade in ihrer reinsten Form auf einem knusprigen Mürbeteigboden.",
                offset: true,
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`relative group ${item.offset ? "md:mt-12" : ""}`}
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6 md:mb-8 relative">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h4 className="font-headline text-2xl md:text-3xl mb-3 md:mb-4 italic">
                  {item.title}
                </h4>
                <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-12 mb-20 md:mb-40">
        <div className="bg-signature-gradient rounded-2xl md:rounded-[2rem] p-10 md:p-16 lg:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10">
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-6 md:mb-8 leading-tight">
              Besuchen Sie uns <br />
              am Kanal
            </h2>
            <p className="text-white/80 text-lg md:text-xl mb-8 md:mb-12 max-w-xl mx-auto font-light">
              Erleben Sie die Atmosphäre von NARA persönlich. Wir freuen uns auf
              Ihren Besuch in Bocholt.
            </p>
            <Link
              href="/kontakt"
              className="inline-block bg-white text-primary px-8 md:px-12 py-4 md:py-5 rounded-full font-headline text-lg md:text-xl tracking-wide uppercase font-medium hover:scale-105 transition-all shadow-xl"
            >
              Tisch Reservieren
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
