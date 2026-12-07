import type { SeoPage } from "@/content/seo/types";

export const howToGetAWiringHarnessQuoteTr: SeoPage = {
  slug: "how-to-get-a-wiring-harness-quote",
  kind: "guide",
  hub: "/wiring-harnesses",
  related: [
    "wiring-harness-manufacturing",
    "cable-assemblies",
    "what-is-a-wiring-harness",
    "/wiring-harnesses",
    "/request-a-quote",
  ],
  meta: {
    title: "Kablaj teklifi nasıl alınır: dosya kontrol listesi",
    description:
      "Kablaj veya kablo montajı teklifi için ne göndermeli: PDF çizim, BOM, konnektör, kablo tipi, adet. 2 iş günü içinde yanıt.",
  },
  crumb: "Kablaj teklifi nasıl alınır",
  kicker: "REHBER",
  h1: "Doğru kablaj teklifi nasıl alınır",
  directAnswer:
    "Doğru bir kablaj teklifi için PDF kablaj çizimi veya bağlantı diyagramı, konnektör ve kablo tipi sabitse malzeme listesi, sipariş adedi, yıllık tahmin ve teklifte görünmesini istediğiniz test veya belge kuralları gerekir. Bunları Corivo’ya gönderin; 2 iş günü içinde fiyat, termin ve üretilebilirlik notu alırsınız.",
  keyFacts: [
    { label: "Diyagram", value: "PDF kablaj çizimi veya bağlantı diyagramı" },
    { label: "BOM", value: "Parça numarası sabitse konnektör, terminal, kablo, kılıf" },
    { label: "Adetler", value: "Sipariş adedi ve tahmini yıllık adet" },
    { label: "Ekler", value: "Gerekiyorsa test, etiket, paketleme ve adlı standartlar" },
    { label: "Teklif süresi", value: "2 iş günü" },
  ],
  sections: [
    {
      heading: "Tekliflenebilir kablaj için hangi dosyalar",
      paragraphs: [
        "Atölye kablajı bir diyagramdan ve bir parça listesinden teklifler. Diyagram güzergâh, dal, konnektör konumu ve pin çıkışını gösterir. Malzeme listesi, seçimler sabitse konnektör serisi, terminal, kablo tipi ve korumayı listeler. Yalnızca fotoğraf güvenilir fiyat için yetmez.",
        "Demet bir metal muhafazaya oturuyorsa muhafaza çizimini ekleyin veya ikisinin tek sevkiyat olduğunu yazın. Böylece rakor plakası, kesim ve kablo boyları hizalanır.",
      ],
    },
    {
      heading: "Fiyatı ve termini değiştiren ayrıntılar",
      paragraphs: [
        "Konnektör ailesi, kablo kesiti veya tipi, ekranlama, dal karmaşıklığı, etiketleme ve elektrik test kuralları teklifi hareket ettirir. Ana malzemeyi forma serbest yazın; karışık tipleri notlara koyun. Sipariş adedi ve yıllık hacim, tek seferlik mi tekrar kiti mi fiyatlanacağını gösterir.",
        "Adlı standartlar ve sertifikalar varsayılmaz. Programınız bunları istiyorsa RFQ’da listeleyin; teklif açıkça dahil edebilir veya reddedebilir.",
      ],
      bullets: [
        "Konnektör serisini ve kablo tipini yazın.",
        "Dal boylarını ve etiket kurallarını belirtin.",
        "Sipariş adedi, yıllık tahmin ve gereken testleri ekleyin.",
      ],
    },
    {
      heading: "Talep gönderildikten sonra ne olur",
      paragraphs: [
        "Dosyaları teklif formuna yükleyin. Corivo 2 iş günü içinde fiyat, üretim termini ve üretilebilirlik notuyla yanıtlar. Üretim termini teklif süresinden ayrıdır ve teklifte yazılır.",
        "Kapsam için kablaj üretimi sayfasına, tanım için kablaj nedir sayfasına, ürün özeti için kablaj hub’ına bakın.",
      ],
    },
  ],
  faq: [
    {
      question: "Kablaj fotoğrafı yeterli mi?",
      answer: "Hayır. PDF çizim veya bağlantı diyagramı gönderin. Fotoğraf bağlam için yardımcı olur ama pin çıkışı ve parça numarasının yerini tutmaz.",
    },
    {
      question: "BOM gerekli mi?",
      answer: "Konnektör ve kablo tipi seçildiyse evet. Açık bırakıldıysa notlarda tercihleri yazın.",
    },
    {
      question: "Kablaj ve muhafazayı birlikte teklifleyebilir miyim?",
      answer: "Evet. Notlarda tek sevkiyat olduğunu yazın ve her iki çizimi ekleyin.",
    },
    {
      question: "Teklif ne kadar sürer?",
      answer: "Eksiksiz talepten sonra 2 iş günü içinde.",
    },
  ],
  updated: "8 Aralık 2026",
};
