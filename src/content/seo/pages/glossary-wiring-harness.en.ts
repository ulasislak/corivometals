import type { SeoPage } from "@/content/seo/types";

export const glossaryWiringHarnessEn: SeoPage = {
  slug: "glossary-wiring-harness",
  kind: "glossary",
  hub: "/wiring-harnesses",
  related: ["what-is-a-wiring-harness", "wiring-harness-manufacturing", "cable-assemblies", "glossary", "/wiring-harnesses"],
  term: "Wiring harness",
  meta: {
    title: "Wiring harness (glossary) | Corivo",
    description:
      "Glossary: a wiring harness is a branched interconnect of wires with connectors and protection, built as one assembly to a drawing.",
  },
  crumb: "Wiring harness",
  kicker: "GLOSSARY",
  h1: "Wiring harness",
  directAnswer:
    "A wiring harness is a manufactured interconnect: multiple conductors cut, terminated, branched, labelled, and protected so they install as one assembly according to a harness drawing or wiring diagram.",
  keyFacts: [
    { label: "Synonyms", value: "Wire harness, cable harness, loom" },
    { label: "Inputs", value: "Harness drawing or wiring diagram; BOM when fixed" },
    { label: "Related terms", value: "Cable assembly, pin-out, connector series, sleeving" },
  ],
  sections: [
    {
      heading: "In manufacturing language",
      paragraphs: [
        "Buyers use “wiring harness” for the physical bundle delivered as a part number. Engineers specify it with a drawing that locks lengths, branches, connectors, and wire types. Production then cuts, strips, crimps or solders, inserts, sleeves, and labels to that identity.",
        "Do not confuse a harness with field wiring done only at install time. A harness is prefabricated. A cable assembly may be a simpler single-run cousin of the same family.",
      ],
    },
    {
      heading: "Where it shows up on Corivo",
      paragraphs: [
        "Corivo’s product hub is wiring harnesses. Service detail is on wiring harness manufacturing. For a plain-language explainer see what is a wiring harness. For RFQ files see how to get a wiring harness quote.",
      ],
    },
  ],
  faq: [
    {
      question: "What does wiring harness mean?",
      answer: "A prefabricated branched wire bundle with connectors and protection, built to a drawing.",
    },
    {
      question: "What file defines a harness?",
      answer: "A PDF harness drawing or wiring diagram, plus a BOM when part numbers are fixed.",
    },
  ],
  updated: "8 December 2026",
};
