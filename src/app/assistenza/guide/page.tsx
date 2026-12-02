import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/data/guides.data";
import { SITE_CONFIG } from "@/config/site.config";

export const metadata: Metadata = {
  title: `Guide di installazione | ${SITE_CONFIG.productName}`,
  description:
    "Guide verificate per installare LabGale e predisporre MongoDB su Windows, macOS e Linux.",
};

export default function GuidesPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-body-sm text-content-muted">
          <Link href="/" className="hover:text-content-primary">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/assistenza" className="hover:text-content-primary">Assistenza</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" className="font-medium text-content-primary">Guide</span>
        </nav>

        <header className="space-y-4 text-center">
          <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-body-sm font-semibold text-brand-700">
            Installazione
          </span>
          <h1 className="text-display font-extrabold tracking-tight text-content-primary md:text-[40px]">
            Guide per sistema operativo
          </h1>
          <p className="text-body-lg leading-relaxed text-content-secondary">
            Seleziona il sistema operativo e segui le indicazioni per il
            pacchetto pubblicato e la configurazione separata del database.
            La presenza di una guida non significa che sia già disponibile una
            release per quel sistema.
          </p>
        </header>

        <nav aria-label="Guide disponibili" className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/assistenza/guide/${guide.slug}`}
              className="group rounded-xl border border-border-subtle bg-white p-6 transition-colors hover:border-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <h2 className="text-heading-3 font-bold text-content-primary group-hover:text-brand-700">
                {guide.title}
              </h2>
              <p className="mt-3 text-body-sm leading-relaxed text-content-secondary">
                {guide.summary}
              </p>
              <span className="mt-5 inline-flex font-semibold text-brand-700">
                Apri la guida <span className="ml-1" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </nav>

        <p className="border-t border-border-subtle pt-5 text-body-sm leading-relaxed text-content-muted">
          Le istruzioni per le funzioni operative saranno aggiunte dopo la
          verifica delle procedure nel gestionale. Per ora questa sezione
          pubblica contiene soltanto le guide di installazione.
        </p>
      </div>
    </div>
  );
}
