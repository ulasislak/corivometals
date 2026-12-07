import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { readPage } from "@/i18n/page";
import { hrefFor } from "@/i18n/locale";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, copy } = readPage((await params).lang);
  return pageMetadata({
    title: copy.wiring.title,
    description: copy.wiring.description,
    path: "/wiring-harnesses",
    lang: locale,
  });
}

export default async function WiringHarnessesPage({ params }: Props) {
  const { locale, copy } = readPage((await params).lang);
  const page = copy.wiring;

  return (
    <>
      <PageHeader kicker={page.kicker} title={page.heading} lede={page.lede} crumb={page.crumb} path="/wiring-harnesses" />

      <div className="mx-auto max-w-page space-y-16 px-4 py-12 sm:py-16">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <div className="max-w-3xl space-y-4 text-slate-700">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{page.coversTitle}</h2>
            {page.covers.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <figure className="overflow-hidden border border-slate-300 bg-slate-950">
            <img
              src="/home/wiring.jpg"
              alt={copy.home.families.find((family) => family.image === "wiring")?.imageAlt ?? page.heading}
              width={1600}
              height={1067}
              className="aspect-[4/3] w-full object-cover opacity-95"
            />
          </figure>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{page.sectorsTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {page.sectors.map((sector, index) => (
              <article
                key={sector.title}
                className="group relative overflow-hidden border border-slate-300 bg-white p-6 transition-colors hover:border-amber-500/60"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-500 via-amber-400 to-transparent opacity-80" />
                <p className="font-mono text-[11px] tracking-[0.2em] text-amber-800">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-950">{sector.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{sector.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border border-slate-300 bg-slate-50 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{page.scaleTitle}</h2>
            <ul className="mt-5 space-y-3">
              {page.scale.map((item) => (
                <li key={item} className="border-l-2 border-amber-500 pl-4 text-sm leading-relaxed text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{page.sendTitle}</h2>
            <ol className="mt-5 space-y-3">
              {page.send.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="font-mono text-xs text-amber-800">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{page.guidesTitle}</h2>
          <ul className="mt-6 divide-y divide-slate-200 border border-slate-300 bg-white">
            {page.guides.map((guide) => (
              <li key={guide.href}>
                <Link
                  href={hrefFor(locale, guide.href)}
                  className="flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-slate-50 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="font-semibold text-slate-950 underline decoration-amber-800/40 underline-offset-4">
                    {guide.title}
                  </span>
                  <span className="text-sm leading-relaxed text-slate-600 sm:max-w-xl sm:text-right">{guide.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="max-w-3xl border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">{page.note}</p>
      </div>

      <CtaBand />
    </>
  );
}
