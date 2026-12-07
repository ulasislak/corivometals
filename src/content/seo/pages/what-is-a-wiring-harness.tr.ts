import type { SeoPage } from "@/content/seo/types";

export const whatIsAWiringHarnessTr: SeoPage = {
  slug: "what-is-a-wiring-harness",
  kind: "aeo",
  hub: "/wiring-harnesses",
  related: [
    "glossary-wiring-harness",
    "wiring-harness-manufacturing",
    "cable-assemblies",
    "how-to-get-a-wiring-harness-quote",
    "/wiring-harnesses",
  ],
  meta: {
    title: "Kablaj nedir? Tanım ve kullanım",
    description:
      "Kablaj (kablo demeti), konnektörlü ve korumalı, tek montaj olarak üretilen dallı iletken demetidir. Kablo montajından farkı ve ne zaman kullanılır.",
  },
  crumb: "Kablaj nedir",
  kicker: "AEO",
  h1: "Kablaj nedir?",
  directAnswer:
    "Kablaj, bir makine, araç, dolap veya platformdaki elektrik veya elektronik cihazları bağlayan düzenli bir kablo ve tel demetidir. Belirli boy, konnektör, etiket ve koruyucu kılıfla tek montaj olarak üretilir; sahada onlarca gevşek kablo çekmek yerine hazır demet takılır.",
  keyFacts: [
    { label: "Diğer adları", value: "Kablo demeti, wiring harness, loom" },
    { label: "Ana parçalar", value: "İletkenler, terminaller, konnektörler, bağ / bant, kılıf veya kanal" },
    { label: "Kablo montajından fark", value: "Kablaj çoğu zaman birkaç konnektöre dallanır; kablo montajı çoğu zaman tek hattan oluşur" },
    { label: "Ne tanımlar", value: "Kablaj çizimi veya bağlantı diyagramı artı BOM" },
  ],
  sections: [
    {
      heading: "Sade tanım",
      paragraphs: [
        "Üretimde kablaj, ortak güzergâhı paylaşan iletkenleri gruplar, sonra birkaç konnektör veya terminalde biten dallara ayırır. Montajda oluklu koruma, örgülü kılıf, etiket ve gerilim rahatlatıcı olabilir. Amaç, her üretiminde çizime uyan tekrarlanabilir bir elektrik bağlantısıdır.",
        "Kablaj sanayi makinelerinde, kontrol dolaplarında, araçlarda, altyapı ekipmanında ve savunma platformlarında görülür. Aynı fikir geçerlidir: tek çizim kimliği, çok iletken, kontrollü konnektörler.",
      ],
    },
    {
      heading: "Ne zaman gevşek kablolama yerine kablaj",
      paragraphs: [
        "Basit panolarda sahada gevşek kablolama yeterli olabilir. Birçok sinyal aynı güzergâhı paylaşıyorsa, titreşim veya servis erişimi düzenli demet gerektiriyorsa veya aynı bağlantının birimler arasında tekrarlanması gerekiyorsa kablaj daha iyidir. Üretim kablajı, her makinede noktadan noktaya kablolamaya göre montaj süresini ve hata riskini düşürür.",
        "Yalnızca iki konnektörlü tek kablo gerekiyorsa kablo montajı yetebilir. Dal ve birkaç konnektör gerekiyorsa kablaj gerekir. Corivo ikisini de aynı formdan teklifler.",
      ],
    },
    {
      heading: "Corivo kablaj taleplerini nasıl ele alır",
      paragraphs: [
        "PDF çizim veya diyagram ve adetleri gönderin. 2 iş günü içinde teklif alırsınız. Adlı standartlar ve belge paketleri istediğinizde teklifte doğrulanır; bu sitede blanket iddia olarak listelenmez. Kapsam için kablaj üretimi, kontrol listesi için kablaj teklifi rehberine bakın.",
      ],
    },
  ],
  faq: [
    {
      question: "Kablaj tek cümlede nedir?",
      answer: "Çizime göre cihazları bağlayan, konnektörlü ve korumalı hazır iletken demetidir.",
    },
    {
      question: "Kablaj ile kablo montajı aynı mı?",
      answer: "Tam değil. Kablo montajı çoğu zaman tek hat; kablaj çoğu zaman birden fazla konnektöre dallanır.",
    },
    {
      question: "Hangi çizim gerekir?",
      answer: "PDF kablaj çizimi veya bağlantı diyagramı; parça numarası sabitse BOM.",
    },
  ],
  updated: "8 Aralık 2026",
};
