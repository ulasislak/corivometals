import type { SeoPage } from "@/content/seo/types";

export const cableAssembliesTr: SeoPage = {
  slug: "cable-assemblies",
  kind: "service",
  hub: "/wiring-harnesses",
  related: [
    "wiring-harness-manufacturing",
    "how-to-get-a-wiring-harness-quote",
    "glossary-wiring-harness",
    "/wiring-harnesses",
    "/enclosures",
  ],
  meta: {
    title: "Kablo montajı ve özel kablo üretimi | Corivo",
    description:
      "Belirtilen konnektör, boy ve etiketle özel kablo montajı. Sanayi ve savunma programları. Çiziminizden 2 iş günü içinde teklif.",
  },
  crumb: "Kablo montajı",
  kicker: "HİZMET",
  h1: "Şartnamenize göre kablo montajı",
  directAnswer:
    "Kablo montajı, tanımlı boy ve pin çıkışına göre konnektör ve koruma takılmış bitmiş bir kablodur. Corivo, çizim veya BOM’dan 2 iş günü içinde özel kablo montajı teklifler; aynı siparişte dallı kablaj da olabilir.",
  keyFacts: [
    { label: "Kapsam", value: "Konnektörlü, etiketli ve kılıflı tek veya çok iletkenli kablolar" },
    { label: "Kablaj ile", value: "Kablo montajı ve dallı demet aynı RFQ’da olabilir" },
    { label: "Dosyalar", value: "PDF çizim veya veri sayfası çağrıları; parça numarası sabitse BOM" },
    { label: "Teklif süresi", value: "2 iş günü" },
  ],
  sections: [
    {
      heading: "Kablo montajı ile kablaj farkı",
      paragraphs: [
        "Kablo montajı çoğu zaman bir veya iki ucunda konnektör olan tek bir hatır. Kablaj ise birkaç konnektöre açılan çok iletkenli dallı demettir. İkisi de aynı yolla tekliflenir: çizim, varsa BOM ve net adet. Programlar çoğu zaman aynı raf veya araçta ikisini birden ister.",
        "Konnektör serisini, kablo tipini, boyu ve varsa overmold veya kılıfı yazın. Montaj Corivo muhafazasına veya pano kesimine oturuyorsa notlarda belirtin ki rakor plakası ve kablaj birlikte kontrol edilsin.",
      ],
    },
    {
      heading: "Teklifi ne değiştirir",
      paragraphs: [
        "Konnektör ailesi, kablo tipi, ekranlama, boy toleransı, etiketleme ve test gereksinimleri fiyatı ve termini belirler. Formdaki serbest metin malzeme başlangıç için yeterlidir; üretilebilirlik notu neyin üretileceğini doğrular. Aynı montaj tekrarlanacaksa yıllık hacim yardımcı olur.",
        "Teklifte yazılmadıkça bir sertifika veya adlı standardın dahil olduğunu varsaymayın. Test veya belge istiyorsanız RFQ’da isteyin ki yanıt bunları ele alsın.",
      ],
    },
    {
      heading: "Kablo montajı teklifi nasıl istenir",
      paragraphs: [
        "PDF’i yükleyin, forma kablo veya konnektör tipini yazın, sipariş ve yıllık adedi ekleyin. 2 iş günü içinde fiyat, termin ve not alırsınız. Tam kontrol listesi için kablaj teklifi rehberine, ürün özeti için kablaj sayfasına bakın.",
      ],
    },
  ],
  faq: [
    {
      question: "Kablo montajı ile kablaj farkı nedir?",
      answer: "Kablo montajı tipik olarak uç konnektörlü tek hat; kablaj dallı çok iletkenli demettir. İkisi aynı RFQ’da olabilir.",
    },
    {
      question: "Çizimdeki konnektör serisine uyabilir misiniz?",
      answer: "Seriyi çizimde veya BOM’da yazın. Teklif o serinin dahil olup olmadığını doğrular.",
    },
    {
      question: "Teklif ne kadar sürer?",
      answer: "Eksiksiz talepten sonra 2 iş günü içinde.",
    },
  ],
  updated: "8 Aralık 2026",
};
