import { seoSitemapPaths } from "@/content/seo/registry";

export const siteName = "Corivo";

export const siteDescription =
  "Custom sheet metal parts, enclosures, CNC parts, and wiring harnesses. Quote in 2 business days, with a price, a lead time, and a manufacturability note. We ship worldwide.";

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

export const siteUrl = trimTrailingSlash(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
);

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "ulas@getcorivo.com";
export const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";

export const company = {
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME?.trim() || "",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS?.trim() || "",
  postalCode: process.env.NEXT_PUBLIC_COMPANY_POSTAL_CODE?.trim() || "",
  city: process.env.NEXT_PUBLIC_COMPANY_CITY?.trim() || "",
  country: process.env.NEXT_PUBLIC_COMPANY_COUNTRY?.trim() || "",
  register: process.env.NEXT_PUBLIC_COMPANY_REGISTER?.trim() || "",
  vat: process.env.NEXT_PUBLIC_COMPANY_VAT?.trim() || "",
  representative: process.env.NEXT_PUBLIC_COMPANY_REPRESENTATIVE?.trim() || "",
};

export const gtmId = "GTM-PT4J7PHX";

export const analytics = {
  src: process.env.NEXT_PUBLIC_ANALYTICS_SRC?.trim() || "",
  domain: process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN?.trim() || "",
};

export function analyticsEnabled(): boolean {
  return Boolean(gtmId);
}

export const policyUpdated = "24 November 2026";

export const quoteWindow = "2 business days";

const coreRoutes = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/sheet-metal", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/enclosures", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/cnc-parts", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/wiring-harnesses", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/industries", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/how-it-works", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/request-a-quote", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/imprint", changeFrequency: "yearly" as const, priority: 0.2 },
  { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
];

export const routes = [...coreRoutes, ...seoSitemapPaths];
