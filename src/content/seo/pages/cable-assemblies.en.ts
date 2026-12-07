import type { SeoPage } from "@/content/seo/types";

export const cableAssembliesEn: SeoPage = {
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
    title: "Cable assemblies and custom cable manufacturing | Corivo",
    description:
      "Custom cable assemblies with specified connectors, lengths, and labels. Industrial and defense programs. Quote in 2 business days from your drawing.",
  },
  crumb: "Cable assemblies",
  kicker: "SERVICE",
  h1: "Cable assemblies built to your specification",
  directAnswer:
    "A cable assembly is a finished cable with connectors and protection fitted to a defined length and pin-out. Corivo quotes custom cable assemblies from a drawing or BOM within 2 business days, alongside branched wiring harnesses when both belong on one order.",
  keyFacts: [
    { label: "Scope", value: "Single- and multi-conductor cables with connectors, labels, and sleeving" },
    { label: "With harnesses", value: "Cable assemblies and branched looms can share one RFQ" },
    { label: "Files", value: "PDF drawing or datasheet callouts; BOM when part numbers are fixed" },
    { label: "Quote window", value: "2 business days" },
  ],
  sections: [
    {
      heading: "Cable assembly versus wiring harness",
      paragraphs: [
        "A cable assembly is usually one cable run with connectors on one or both ends. A wiring harness is a branched bundle of many conductors that fan out to several connectors. Both are quoted the same way: from a drawing, a BOM when available, and clear quantities. Programs often need both on the same rack or vehicle.",
        "Name the connector series, cable type, length, and any overmold or sleeve. If the assembly mates to a Corivo enclosure or panel cut-out, say so in the notes so gland plates and harnesses are checked together.",
      ],
    },
    {
      heading: "What changes the quote",
      paragraphs: [
        "Connector family, wire or cable type, shielding, length tolerance, labelling, and test requirements drive price and lead time. Free-text material on the form is enough to start; the manufacturability note confirms what can be built. Annual volume helps when the same assembly will repeat.",
        "Do not assume a certificate or named standard is included unless the quote lists it. Ask for tests or documents on the RFQ so the reply addresses them.",
      ],
    },
    {
      heading: "How to request a cable-assembly quote",
      paragraphs: [
        "Upload the PDF, write the cable or connector type on the form, and include order and annual quantities. You receive price, lead time, and notes within 2 business days. For a full checklist, see how to get a wiring harness quote. For the product hub, see wiring harnesses.",
      ],
    },
  ],
  faq: [
    {
      question: "What is the difference between a cable assembly and a harness?",
      answer: "A cable assembly is typically one run with end connectors; a harness is a branched multi-conductor loom. Both can be on one RFQ.",
    },
    {
      question: "Can you match a connector series on my drawing?",
      answer: "Name the series on the drawing or BOM. The quote confirms whether that series is included.",
    },
    {
      question: "How long for a quote?",
      answer: "Within 2 business days of a complete request.",
    },
  ],
  updated: "8 December 2026",
};
