import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site.config";
import { ReleaseDownloads } from "@/components/downloads/ReleaseDownloads";

export const metadata: Metadata = {
  title: `Download e requisiti | ${SITE_CONFIG.productName}`,
  description:
    "Consulta le release stabili di LabGale, i pacchetti effettivamente pubblicati, le dimensioni, le architetture e i checksum disponibili.",
};

const INSTALL_GUIDES = [
  { label: "Windows", href: "/assistenza/guide/installazione-windows" },
  { label: "macOS", href: "/assistenza/guide/installazione-macos" },
  { label: "Linux", href: "/assistenza/guide/installazione-linux" },
];

export default function DownloadPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl space-y-4 text-center">
          <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-body-sm font-semibold text-brand-700">
            Release ufficiali
          </span>
          <h1 className="text-display font-extrabold tracking-tight text-content-primary md:text-[40px]">
            Download di {SITE_CONFIG.productName}
          </h1>
          <p className="text-body-lg leading-relaxed text-content-secondary">
            Versioni, collegamenti ai pacchetti, dimensioni e checksum vengono
            recuperati dalla release stabile pubblicata su GitHub. Questa pagina
            non propone pacchetti di sviluppo o versioni non ancora rilasciate.
          </p>
        </header>

        <ReleaseDownloads />

        <section className="rounded-xl border border-border-subtle bg-white p-6 md:p-8">
          <h2 className="text-heading-2 font-bold text-content-primary">
            Installazione e database
          </h2>
          <p className="mt-3 text-body-md leading-relaxed text-content-secondary">
            LabGale si collega a un database MongoDB configurato dalla farmacia.
            La versione minima richiesta è MongoDB 4.2; verifica nelle note
            della release eventuali requisiti aggiornati.
            La procedura per predisporre il database varia in base al sistema
            operativo; su Windows l'installer può proporre l'installazione di
            MongoDB, mentre su macOS e Linux il database va installato
            separatamente.
          </p>
          <nav aria-label="Guide di installazione" className="mt-5 flex flex-wrap gap-3">
            {INSTALL_GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="inline-flex min-h-11 items-center rounded-md border border-brand-600 px-4 py-2 text-body-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                Guida {guide.label}
              </Link>
            ))}
          </nav>
          <p className="mt-5 text-body-sm text-content-muted">
            Per configurazione, requisiti e note di rilascio, fai riferimento
            alle guide e alle informazioni associate al singolo pacchetto.
            L'utilizzo e la gestione dell'infrastruttura restano a carico della
            farmacia. Consulta anche i{" "}
            <Link href="/termini" className="font-semibold text-brand-700 hover:underline">
              termini di utilizzo
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
