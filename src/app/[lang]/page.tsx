import type { Metadata } from "next";
import Link from "next/link";
import { ClaimList } from "@/components/claim-list";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { HomeHero } from "@/components/home-hero";
import { ProcessSteps } from "@/components/process-steps";
import { RfqForm } from "@/components/rfq-form";
import { SpecTable } from "@/components/spec-table";
import { JsonLd } from "@/components/json-ld";
import { readPage } from "@/i18n/page";
import { hrefFor } from "@/i18n/locale";
import { faqPageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, copy } = readPage((await params).lang);
  return pageMetadata({ title: copy.home.title, description: copy.description, path: "/", lang: locale });
}

const photos = {
  sheet: { src: "/home/sheet-metal.jpg", width: 1600, height: 1067 },
  enclosure: { src: "/home/enclosure.jpg", width: 1600, height: 1067 },
  cnc: { src: "/home/cnc.jpg", width: 1400, height: 1120 },
  wiring: { src: "/home/wiring.jpg", width: 1600, height: 1067 },
} as const;

export default async function HomePage({ params }: Props) {
  const { locale, copy } = readPage((await params).lang);
  return (
    <>
      <HomeHero
        brand="CORIVO"
        eyebrow={copy.home.eyebrow}
        h1={copy.home.h1}
        lede={copy.home.lede}
        imageAlt={copy.home.cuttingAlt}
        imageSrc="/home/hero.jpg"
        quoteLabel={copy.home.heroQuote}
        productsLabel={copy.home.heroProducts}
        quoteHref={`${hrefFor(locale, "/")}#quote`}
        productsHref={`${hrefFor(locale, "/")}#products`}
      />

      <section id="quote" className="scroll-mt-24 border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-page px-4 py-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800">{copy.home.eyebrow}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{copy.cta.title}</h2>
            <p className="mt-3 max-w-xl text-slate-600">{copy.cta.text}</p>
          </div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-12">
            <RfqForm />
            <aside className="space-y-8 lg:pt-1">
              <ClaimList items={copy.claims} />
              <SpecTable table={copy.tables.material} compact />
            </aside>
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-20 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-page px-4 py-12 sm:py-16">
          <p className="font-mono text-xs tracking-[0.18em] text-amber-800">{copy.home.processKicker}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{copy.home.processTitle}</h2>
          <p className="mt-3 max-w-2xl text-slate-700">{copy.home.processText}</p>
          <div className="mt-8">
            <ProcessSteps steps={copy.steps} />
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-20 border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto max-w-page px-4 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-400">{copy.home.productsKicker}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{copy.home.productsTitle}</h2>
            <p className="mt-3 text-slate-300">{copy.home.productsText}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {copy.home.families.map((family, index) => {
              const photo = photos[family.image];
              return (
                <Link
                  key={family.href}
                  href={hrefFor(locale, family.href)}
                  className="group relative flex min-h-[22rem] flex-col overflow-hidden border border-white/10 bg-slate-900 transition duration-300 hover:border-amber-400/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={family.imageAlt}
                      width={photo.width}
                      height={photo.height}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <span className="absolute left-4 top-4 font-mono text-[11px] tracking-[0.2em] text-amber-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-white">{family.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{family.text}</p>
                    {family.sectors ? (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {family.sectors.map((sector) => (
                          <li
                            key={sector}
                            className="border border-white/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-200"
                          >
                            {sector}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition group-hover:gap-3">
                      {family.link}
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="why" className="scroll-mt-20 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-page px-4 py-12 sm:py-16">
          <p className="font-mono text-xs tracking-[0.18em] text-amber-800">{copy.home.whyKicker}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{copy.home.whyTitle}</h2>
          <div className="mt-8 grid gap-px overflow-hidden border border-slate-300 bg-slate-300 lg:grid-cols-3">
            {copy.reasons.map((reason, index) => (
              <article key={reason.title} className="bg-white p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-amber-800">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-950">{reason.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-page px-4 py-12 sm:py-16">
          <p className="font-mono text-xs tracking-[0.18em] text-amber-800">{copy.home.faqKicker}</p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{copy.home.faqTitle}</h2>
            <Link href={hrefFor(locale, "/faq")} className="text-sm font-semibold text-amber-800 underline decoration-amber-800/40 underline-offset-4">
              {copy.home.faqLink}
            </Link>
          </div>
          <div className="mt-8">
            <FaqList items={copy.faq.items} />
          </div>
        </div>
      </section>

      <CtaBand href="/#quote" />
      <JsonLd data={faqPageJsonLd(copy.faq.items, locale)} />
    </>
  );
}
