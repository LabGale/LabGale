import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site.config";
import { getOfficialRepositoryUrl } from "@/config/github.config";
import { Card } from "@/components/ui/Card";
import { FlaskConical, HardDrive, ShieldCheck } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: `Il progetto open source | ${SITE_CONFIG.productName}`,
  description:
    "Origine, licenza e principi del progetto indipendente LabGale, ideato e sviluppato da Stefano Perna.",
};

export default function OpenSourceProjectPage() {
  const repositoryUrl = getOfficialRepositoryUrl();

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4 text-center">
          <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-body-sm font-semibold text-brand-700">
            Filosofia del progetto
          </span>
          <h1 className="text-display font-extrabold tracking-tight text-content-primary md:text-[40px]">
            Il progetto open source
          </h1>
          <p className="text-body-lg leading-relaxed text-content-secondary">
            LabGale è un progetto indipendente ideato e sviluppato da Stefano
            Perna, farmacista che si occupa direttamente del laboratorio
            galenico.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Card padding="lg" className="space-y-3 border-border-subtle bg-white">
            <FlaskConical className="h-6 w-6 text-brand-700" aria-hidden="true" />
            <h2 className="text-heading-3 font-bold text-content-primary">
              Esperienza diretta
            </h2>
            <p className="text-body-sm leading-relaxed text-content-secondary">
              Lo sviluppo nasce dall'esperienza professionale nel lavoro di
              laboratorio e dall'attenzione alle attività quotidiane del
              farmacista preparatore.
            </p>
          </Card>
          <Card padding="lg" className="space-y-3 border-border-subtle bg-white">
            <ShieldCheck className="h-6 w-6 text-brand-700" aria-hidden="true" />
            <h2 className="text-heading-3 font-bold text-content-primary">
              Trasparenza
            </h2>
            <p className="text-body-sm leading-relaxed text-content-secondary">
              Il progetto è destinato alla pubblicazione con licenza
              AGPL-3.0. Il codice sorgente sarà collegato da questa pagina
              quando il repository pubblico ufficiale sarà disponibile.
            </p>
          </Card>
          <Card padding="lg" className="space-y-3 border-border-subtle bg-white">
            <HardDrive className="h-6 w-6 text-brand-700" aria-hidden="true" />
            <h2 className="text-heading-3 font-bold text-content-primary">
              Indipendenza
            </h2>
            <p className="text-body-sm leading-relaxed text-content-secondary">
              La distribuzione gratuita e open source è una scelta personale
              dell'autore. Il progetto non è gestito da un team o da una
              struttura di assistenza.
            </p>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-heading-2 font-bold text-content-primary">
            Condivisione e contributi
          </h2>
          <p className="text-body-md leading-relaxed text-content-secondary">
            Rendere disponibile il lavoro svolto permette ad altri
            professionisti e sviluppatori di esaminarlo, utilizzarlo e
            contribuire nel rispetto della licenza. Le modalità di
            contribuzione saranno pubblicate insieme al repository ufficiale.
          </p>
          {repositoryUrl ? (
            <div className="flex flex-wrap gap-4">
              <a className="font-semibold text-brand-700 hover:underline" href={repositoryUrl} target="_blank" rel="noopener noreferrer">
                Repository GitHub
              </a>
              <a className="font-semibold text-brand-700 hover:underline" href={`${repositoryUrl}/tree/main`} target="_blank" rel="noopener noreferrer">
                Codice sorgente
              </a>
              <a className="font-semibold text-brand-700 hover:underline" href={`${repositoryUrl}/releases`} target="_blank" rel="noopener noreferrer">
                Release
              </a>
            </div>
          ) : (
            <p className="rounded-lg border border-border-subtle bg-slate-50 p-4 text-body-sm text-content-secondary">
              Il repository pubblico ufficiale è in preparazione. I collegamenti
              al codice e alle release saranno attivati dopo la sua
              pubblicazione; non vengono collegati repository di sviluppo.
            </p>
          )}
        </section>

        <section className="space-y-4 border-t border-border-subtle pt-7">
          <h2 className="text-heading-2 font-bold text-content-primary">
            Licenza AGPL-3.0
          </h2>
          <p className="text-body-md leading-relaxed text-content-secondary">
            La licenza scelta per LabGale è la GNU Affero General Public
            License versione 3 (AGPL-3.0). I diritti e gli obblighi applicabili
            sono quelli definiti dal testo integrale della licenza.
          </p>
          <a
            href="https://www.gnu.org/licenses/agpl-3.0.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline"
          >
            Leggi il testo ufficiale della GNU AGPL-3.0
          </a>
        </section>

        <section className="border-t border-border-subtle pt-7">
          <h2 className="text-heading-2 font-bold text-content-primary">
            Distribuzione e dati
          </h2>
          <p className="mt-3 text-body-md leading-relaxed text-content-secondary">
            LabGale è distribuito gratuitamente per scelta del suo autore.
            L'applicazione utilizza MongoDB; la farmacia sceglie e gestisce
            l'infrastruttura e i dati. Per i dettagli tecnici consulta la
            panoramica del{" "}
            <Link href="/software" className="font-semibold text-brand-700 hover:underline">
              software
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
