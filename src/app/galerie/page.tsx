import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie | NARA Café & Bistro",
  description: "Einblick in unsere Welt – Momente des Genusses bei NARA.",
};

const galleryItems = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6b7nliDXcxDG-wBEhwnlyolpBRyKQ8im7IZrwUtjbhH75txYEPr1msZ6YQ2cotjCl-FLryAKpr-5PnvsImKvE_H9BGpJxsAvIOOpJ8692fDjFUS6bhR-JwvT1_Y_i1kp2y-BThBRKSArmfQSz6V88tYVZxOoxh1JP2Nd_WrATU0MHY2qC_Ldg3U592IV_GTJ9AreYQP7VUaZYRCRVDV4QuTBJgwAWFS4nNP0_IyhIbIsvI4B8Hr3K4c3XQK11-jY9D1oudU_-btZz",
    alt: "NARA Interior",
    label: "Das Ambiente",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkv5jl5Pm6fCyv5L1SQcJtXnMPBxbdT4TysfrONmioxJGSo29EPYANIBuQE2FMzlxsG_m_ZWXqRqriViDDvrKCDGIlbkay-xilBK7Hc0fFnX71VcDQaa-3u7N33xwYg2rOZp45ZB2WKrq3H6R3v35amrr6-mjf9bN67P_9UMdahuDHzs4ZqlApctwiUPWMGFqSSkU0G9Rs9xAT-AzZJ2GphjQqdpCmVfPRgD7bbpZCH05bcwdbx_cBSYCfzkFaBM30LTwd4I_mzsrb",
    alt: "NARA Signature Drink",
    label: "Signatur Cocktails",
    aspect: "aspect-square",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeahNgXgkEThxHNAVE9t4sj40Pg3NGFmrdUP3wLe4E9_12sfQ2PwoOTkMDBjFiqVy-6x1hK_wqyL0_AmR8fFP8gLS0690oR-nhBjfDjrbWTyipgvS45sWXKYk3WhkZKhrqyghMrFl0nBjGS0aXAnDCycOFTcIR3-1ABGxIkNsHdOwRlSfbnJNIm_z-sG60GH7kdqi_mxxJAZHKkB9jjueuyxMU2S5aKERg_8Q00CC_nuqe49W7JTM4CJ-G6RESFtwMlGXqR7BHW_a1",
    alt: "NARA Dessert",
    label: "Süße Versuchung",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp5S9hTUPiANmBf8N9pYkVg47WNYJZ_RCK_maGZHpJ0QD7APjflDgoSImTlYl-YuMOYyW4Af93KWxhEygKUiQ0uRQX_GyMMygLerJUw97g_oSlCrEtguteETSaNvZIT1Hf_1ATTTdyU94Zbw9joSzDqdjriIkZvLiYelQQMxaANHzk7-22cocwfMwP0FMyYNS8u9PVE7CxboHt5bjR9wGO9aS6TM2iYRNYjzoiDPlkXYQVIT_IIlsQuHj0xqqHrsBZ4fpDcSGJEqEg",
    alt: "NARA Lifestyle",
    label: "Gemeinsam Genießen",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfvCZYCMllfuGfbk7wNHDlLr30l0EOCmKZSBg10k2-3MF5UuS03OJfPM7WdVxEyxxQAjg9AQZqvMLdceXc0JKrIqaMja_MLthf8LKlysdoGtLNCIXoSeF7yZ4qdWndBc1P4rWwvAOHZUoge21makN2nCIw5TL7eMHeSunOqRmB1HYKFE9KvCgw3VWsytK8IJdGurTdXpXHkSY0XumPLeR4qYbjNMiJkxN2KYAw3-MrnGGeWrc-8DS9wwQLpRu7LzGHK5O3IjKMf-KD",
    alt: "NARA Brunch",
    label: "Kulinarische Ästhetik",
    aspect: "aspect-[9/16]",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQhIUswsUtmp2d2JqW2qPONde52ECtyZPRWnIVolk4jlpqcyCfftbN5nXkNlpKCt-YNXkBRgFuDGJAT1cbv-F3XcgG_-BqKbOBsjww6E068uMu7NJpEmJ2p8oZG8AtHaRgAT35tEZmOwKH2AIOT5X0Wa2x1BQOby_yQ0CSZYrPH55r5NAqADpR81PiNKzkWWByj_x-oGn-qOaUWcPRcLmicWMgo1R4vC_1qpT3BjPfyBrIOukCIX4AfNnj7ndo4evjfTqnwGHJhllT",
    alt: "NARA Entrance",
    label: "Eingang zur Welt von NARA",
    aspect: "aspect-square",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKpqsxEiKWsqcuE2oAWtKjIHiDfsurbQS0vKC3VPo1EjwLARxyVpr8dHaZX1mm5_vN7S260JIGwDAszn87KXGMgFQk_53Xw4fdmMKcdq0VgAUeibyjIzYFr_OsojqEex3IYmB6sZZsEesR4qk6aC6Ih0351WIiUHNglC2pyDXfsuxtY0M59nJGIWy3Hz3pSuh27QM3CSYdlRR4yayo0HoLhDAo2tPSzndy9r5ow49Qq2OKXfJI1W0Nk83gVu-vyC0QmZrG68xqyWwI",
    alt: "NARA Drink Detail",
    label: "Erfrischung pur",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMqlTDdncB9Tb32EwEb6QQY9b9mscRnS_CdXg2seWdrdHa0V5VAW1BSKMfbLX_wRUzX42KuQ5yYvejjf_cOADckfeSazWOGLqYO2t8rDMZy_vYnmJzE810lY72ltkpirpOIHoIVPpKMIsJBuvUTFvt7ha5PPbucZ9pQDyceKFpxDXdltSsqBipW9ZWciXE7UpKGOLqgIMSIMxw-jD7cBqlAFHXVhwYEzBvz1rlPgg9irAH5bEP8olJoDjEiaV-ub91w8BAyL8Kd3o7",
    alt: "NARA Dining",
    label: "Dinner bei Kerzenschein",
    aspect: "aspect-[3/4]",
  },
];

export default function GaleriePage() {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      {/* Header */}
      <header className="max-w-[1440px] mx-auto px-6 md:px-12 mb-16 md:mb-20 text-center">
        <span className="font-label text-sm tracking-[0.3em] uppercase text-on-surface-variant block mb-4">
          Einblick in unsere Welt
        </span>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-on-surface leading-tight mb-8">
          Momente des <br />
          <span className="italic text-primary">Genusses</span>
        </h1>
        <div className="w-24 h-px bg-outline-variant/30 mx-auto" />
      </header>

      {/* Gallery Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="masonry-grid">
          {galleryItems.map((item) => (
            <div
              key={item.alt}
              className="masonry-item group cursor-pointer relative overflow-hidden bg-surface-container-low"
            >
              <div className={`${item.aspect} overflow-hidden relative`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
                <p className="font-headline italic text-white text-lg md:text-xl">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote Section */}
      <section className="mt-20 md:mt-32 py-16 md:py-24 bg-surface-container-low text-center overflow-hidden">
        <div className="max-w-[800px] mx-auto px-6 md:px-12 relative">
          <span
            className="material-symbols-outlined text-5xl md:text-6xl text-primary/20 absolute -top-8 md:-top-12 left-0 select-none"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            format_quote
          </span>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl italic text-secondary leading-relaxed mb-6 md:mb-8">
            &ldquo;Gastronomie ist für uns die Kunst, mit allen Sinnen zu
            erzählen – ein Zusammenspiel aus Design, Geschmack und
            Herzlichkeit.&rdquo;
          </h2>
          <p className="font-label text-sm tracking-widest uppercase text-on-surface-variant">
            — Das Team von NARA
          </p>
        </div>
      </section>
    </div>
  );
}
