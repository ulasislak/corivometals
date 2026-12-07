import type { SeoPage } from "@/content/seo/types";

export const glossaryWiringHarnessTr: SeoPage = {
  slug: "glossary-wiring-harness",
  kind: "glossary",
  hub: "/wiring-harnesses",
  related: ["what-is-a-wiring-harness", "wiring-harness-manufacturing", "cable-assemblies", "glossary", "/wiring-harnesses"],
  term: "Kablaj (wiring harness)",
  meta: {
    title: "Kablaj / wiring harness (sözlük) | Corivo",
    description:
      "Sözlük: kablaj, çizime göre tek montaj olarak üretilen, konnektörlü ve korumalı dallı iletken bağlantısıdır.",
  },
  crumb: "Kablaj",
  kicker: "SÖZLÜK",
  h1: "Kablaj (wiring harness)",
  directAnswer:
    "Kablaj, birden fazla iletkenin kesilip uçlandırıldığı, dallandığı, etiketlendiği ve korunduğu; kablaj çizimi veya bağlantı diyagramına göre tek montaj olarak takılan üretilmiş bir bağlantıdır.",
  keyFacts: [
    { label: "Eş anlamlılar", value: "Kablo demeti, wiring harness, loom" },
    { label: "Girdiler", value: "Kablaj çizimi veya bağlantı diyagramı; sabitse BOM" },
    { label: "İlgili terimler", value: "Kablo montajı, pin çıkışı, konnektör serisi, kılıf" },
  ],
  sections: [
    {
      heading: "Üretim dilinde",
      paragraphs: [
        "Alıcılar “kablaj”ı parça numarası olarak teslim edilen fiziksel demet için kullanır. Mühendisler boy, dal, konnektör ve kablo tipini kilitleyen çizimle belirtir. Üretim bu kimliğe göre keser, soyar, sıkar veya lehimler, takar, kılıflar ve etiketler.",
        "Kablajı yalnızca montaj anında yapılan saha kablolamasıyla karıştırmayın. Kablaj önceden üretilir. Kablo montajı aynı ailenin daha basit, çoğu zaman tek hatlı akrabası olabilir.",
      ],
    },
    {
      heading: "Corivo’da nerede geçer",
      paragraphs: [
        "Ürün hub’ı kablaj sayfasıdır. Hizmet ayrıntısı kablaj üretiminde. Sade anlatım için kablaj nedir. RFQ dosyaları için kablaj teklifi rehberine bakın.",
      ],
    },
  ],
  faq: [
    {
      question: "Kablaj ne demek?",
      answer: "Çizime göre üretilmiş, konnektörlü ve korumalı, dallı hazır iletken demeti.",
    },
    {
      question: "Kablajı hangi dosya tanımlar?",
      answer: "PDF kablaj çizimi veya bağlantı diyagramı; parça numarası sabitse BOM.",
    },
  ],
  updated: "8 Aralık 2026",
};
