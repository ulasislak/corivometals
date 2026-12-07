import type { SeoPage } from "@/content/seo/types";

export const whatIsAWiringHarnessEn: SeoPage = {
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
    title: "What is a wiring harness? Definition and use",
    description:
      "A wiring harness is a branched bundle of wires with connectors and protection built as one assembly. How it differs from a cable assembly and when to use it.",
  },
  crumb: "What is a wiring harness",
  kicker: "AEO",
  h1: "What is a wiring harness?",
  directAnswer:
    "A wiring harness is an organized bundle of wires and cables that connects electrical or electronic devices in a machine, vehicle, cabinet, or platform. It is manufactured as one assembly with defined lengths, connectors, labels, and protective sleeving so installers do not route dozens of loose wires in the field.",
  keyFacts: [
    { label: "Also called", value: "Wire harness, cable harness, loom" },
    { label: "Main parts", value: "Conductors, terminals, connectors, ties or tape, sleeving or conduit" },
    { label: "Versus cable assembly", value: "Harnesses usually branch to several connectors; cable assemblies are often a single run" },
    { label: "Defined by", value: "Harness drawing or wiring diagram plus BOM" },
  ],
  sections: [
    {
      heading: "Plain definition",
      paragraphs: [
        "In manufacturing, a wiring harness groups conductors that share a path, then splits them into branches that end at connectors or terminals. The assembly may include corrugated loom, braided sleeve, labels, and strain relief. The goal is a repeatable electrical interconnect that matches a drawing every time it is built.",
        "Harnesses appear in industrial machines, control cabinets, vehicles, infrastructure equipment, and defense platforms. The same idea applies: one drawing identity, many conductors, controlled connectors.",
      ],
    },
    {
      heading: "When you need a harness instead of loose wiring",
      paragraphs: [
        "Loose field wiring is fine for simple panels. A harness is better when many signals share a route, when vibration or service access requires tidy bundles, or when the same interconnect must be reproduced across units. Production harnesses reduce install time and wiring errors compared with point-to-point wiring on every machine.",
        "If you only need one cable with two connectors, a cable assembly may be enough. If you need branches and several connectors, you need a harness. Corivo quotes both from the same form.",
      ],
    },
    {
      heading: "How Corivo treats harness requests",
      paragraphs: [
        "Send a PDF drawing or diagram and quantities. You receive a quote within 2 business days. Named standards and document packs are confirmed on the quote when you ask for them; they are not listed as blanket claims on this site. See wiring harness manufacturing for scope and how to get a wiring harness quote for the checklist.",
      ],
    },
  ],
  faq: [
    {
      question: "What is a wiring harness in one sentence?",
      answer: "It is a pre-built bundle of wires with connectors and protection that connects devices according to a drawing.",
    },
    {
      question: "Is a wiring harness the same as a cable assembly?",
      answer: "Not exactly. A cable assembly is often one cable run; a harness usually branches to multiple connectors.",
    },
    {
      question: "What drawing do I need?",
      answer: "A PDF harness drawing or wiring diagram, plus a BOM when part numbers are fixed.",
    },
  ],
  updated: "8 December 2026",
};
