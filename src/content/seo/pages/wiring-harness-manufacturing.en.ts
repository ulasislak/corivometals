import type { SeoPage } from "@/content/seo/types";

export const wiringHarnessManufacturingEn: SeoPage = {
  slug: "wiring-harness-manufacturing",
  kind: "service",
  hub: "/wiring-harnesses",
  related: [
    "cable-assemblies",
    "how-to-get-a-wiring-harness-quote",
    "what-is-a-wiring-harness",
    "glossary-wiring-harness",
    "/wiring-harnesses",
  ],
  meta: {
    title: "Wiring harness manufacturing to drawing | Corivo",
    description:
      "Custom wiring harness manufacturing for industrial, vehicle, infrastructure, and defense programs. Prototype to series. Quote in 2 business days from your drawing.",
  },
  crumb: "Wiring harness manufacturing",
  kicker: "SERVICE",
  h1: "Wiring harness manufacturing from your drawing",
  directAnswer:
    "Wiring harness manufacturing builds bundled cables with the connectors, labels, and protection named on your drawing. Corivo quotes harnesses from a PDF wiring diagram and bill of materials within 2 business days, for prototypes and repeat series across industrial, vehicle, infrastructure, and defense programs.",
  keyFacts: [
    { label: "Typical builds", value: "Point-to-point harnesses, branched looms, panel jumpers, cable assemblies" },
    { label: "Scale", value: "One-off prototypes through repeat series" },
    { label: "Preferred files", value: "PDF wiring diagram or harness drawing; BOM when connectors and wire types are fixed" },
    { label: "Sectors", value: "Industrial machines, vehicles, infrastructure, defense and security platforms" },
    { label: "Quote window", value: "2 business days" },
  ],
  sections: [
    {
      heading: "What harness manufacturing covers",
      paragraphs: [
        "A wiring harness is a set of conductors cut, stripped, terminated, routed, and protected as one assembly. Manufacturing includes cutting to length, crimping or soldering terminals, inserting connectors, applying sleeving or corrugated loom, labelling, and bundling. The finished harness should match the drawing for connector series, pin-outs, wire types, and branch lengths.",
        "Builds range from a single prototype for a first article to repeat kits that keep the same harness identity across batches. Quantity and estimated annual volume belong on the RFQ so pricing can reflect both the first lot and later production.",
      ],
    },
    {
      heading: "What to put on the drawing",
      paragraphs: [
        "Send a harness drawing or wiring diagram in PDF. When connectors and wire types are fixed, add a bill of materials. Name the connector series, wire gauge or type, labelling rules, and any shielding or protective sleeving that must be used. Branch lengths and tie-off points should be clear enough that two builds of the same identity match.",
        "If a program needs a named standard, test, or document pack, write it in the notes. Corivo does not publish a fixed list of military or aerospace certificates on this website. The quote states what is included after those requirements are reviewed.",
      ],
      bullets: [
        "PDF harness drawing or wiring diagram.",
        "BOM for connectors, terminals, wire, and sleeving when fixed.",
        "Order quantity and estimated annual quantity.",
        "Any test, marking, or packing rule that must appear on the quote.",
      ],
    },
    {
      heading: "Sectors and scale",
      paragraphs: [
        "Industrial machines and control panels often need looms and jumpers that ship with sheet-metal guards or enclosures. Vehicles and mobile equipment need power and signal looms where the environment and connector series are named on the drawing. Infrastructure and energy cabinets need field and panel cabling when the BOM is defined. Defense and security platforms use the same quote path: the drawing and packing list define the build; named standards are confirmed on the quote when requested.",
        "Prototype and first-article builds support fit checks and design freezes. Series kits keep the same harness identity across lots. Say when the harness should ship with an enclosure or CNC part so interfaces can be checked together.",
      ],
    },
    {
      heading: "How Corivo quotes harnesses",
      paragraphs: [
        "Upload the drawing on the quote form, write the material or cable type as free text, and give quantities. You receive a reply within 2 business days with price, lead time, and manufacturability notes. Production lead time is written on the quote and is separate from the quote window.",
        "We ship worldwide under the Incoterm printed on the quote. Drawings stay in a private file store. An NDA is available on request before production files are shared.",
      ],
    },
  ],
  faq: [
    {
      question: "Do you manufacture wiring harnesses to drawing?",
      answer: "Yes. Send a PDF harness drawing or wiring diagram, plus a BOM when connectors and wire types are fixed.",
    },
    {
      question: "Can you quote a single prototype?",
      answer: "Yes. Prototypes and series use the same quote path. Include quantity and estimated annual volume.",
    },
    {
      question: "Do you claim MIL-SPEC or aerospace certification on the website?",
      answer: "No. If a program needs a named standard or document pack, write it on the RFQ. The quote confirms what is included.",
    },
    {
      question: "Can a harness ship with an enclosure?",
      answer: "Yes, when you say so in the notes so both items are one shipment.",
    },
    {
      question: "How long until I get a price?",
      answer: "Within 2 business days of a complete request.",
    },
  ],
  updated: "8 December 2026",
};
