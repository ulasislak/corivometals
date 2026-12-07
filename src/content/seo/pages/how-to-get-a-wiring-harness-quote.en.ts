import type { SeoPage } from "@/content/seo/types";

export const howToGetAWiringHarnessQuoteEn: SeoPage = {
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
    title: "How to get a wiring harness quote: file checklist",
    description:
      "What to send for a wiring harness or cable-assembly quote: PDF drawing, BOM, connectors, wire type, quantities. Reply in 2 business days.",
  },
  crumb: "How to get a harness quote",
  kicker: "GUIDE",
  h1: "How to get an accurate wiring harness quote",
  directAnswer:
    "An accurate wiring harness quote needs a PDF harness drawing or wiring diagram, a bill of materials when connectors and wire types are fixed, the order quantity, an annual estimate, and any test or document rules you need on the quote. Send these to Corivo and you receive a reply within 2 business days with price, lead time, and manufacturability notes.",
  keyFacts: [
    { label: "Geometry / diagram", value: "PDF harness drawing or wiring diagram" },
    { label: "BOM", value: "Connectors, terminals, wire, sleeving when part numbers are fixed" },
    { label: "Quantities", value: "Order quantity and estimated annual quantity" },
    { label: "Extras", value: "Test, labelling, packing, and named standards if required" },
    { label: "Quote window", value: "2 business days" },
  ],
  sections: [
    {
      heading: "The files that make a harness quoteable",
      paragraphs: [
        "A workshop quotes a harness from a diagram and from a parts list. The diagram shows routes, branches, connector positions, and pin-outs. The bill of materials lists connector series, terminals, wire types, and protection when those choices are fixed. A photo alone is not enough for a reliable price.",
        "If the harness mates to a metal enclosure, include the enclosure drawing or say that both items are one shipment. That keeps gland plates, cut-outs, and cable lengths aligned.",
      ],
    },
    {
      heading: "Details that change price and lead time",
      paragraphs: [
        "Connector family, wire gauge or cable type, shielding, branch complexity, labelling, and electrical test rules all move the quote. Write the main material as free text on the form; use the notes for mixed types. Order quantity and annual volume tell the workshop whether to price a one-off or a repeat kit.",
        "Named standards and certificates are not assumed. If your program needs them, list them on the RFQ so the quote can include or decline them explicitly.",
      ],
      bullets: [
        "Name connector series and wire or cable type.",
        "State branch lengths and label rules.",
        "Add order quantity, annual estimate, and any required tests.",
      ],
    },
    {
      heading: "What happens after you send the request",
      paragraphs: [
        "Upload files on the quote form. Corivo replies within 2 business days with price, production lead time, and manufacturability notes. Production lead time is separate from the quote window and is printed on the quote.",
        "For manufacturing scope see wiring harness manufacturing. For definitions see what is a wiring harness. For product overview open the wiring harnesses hub.",
      ],
    },
  ],
  faq: [
    {
      question: "Is a photo of a harness enough?",
      answer: "No. Send a PDF drawing or wiring diagram. A photo can help context but does not replace pin-outs and part numbers.",
    },
    {
      question: "Do I need a BOM?",
      answer: "Yes when connectors and wire types are already chosen. If they are open, say so and list preferences in the notes.",
    },
    {
      question: "Can I quote harness and enclosure together?",
      answer: "Yes. Say they are one shipment in the notes and attach both drawings.",
    },
    {
      question: "How long until I get a quote?",
      answer: "Within 2 business days of a complete request.",
    },
  ],
  updated: "8 December 2026",
};
