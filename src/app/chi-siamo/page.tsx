import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site.config";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: `Chi sviluppa ${SITE_CONFIG.productName}`,
  description:
    "Conosci Stefano Perna, farmacista e autore del progetto indipendente LabGale.",
};

export default function AboutPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4 text-center">
          <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-body-sm font-semibold text-brand-700">
            Origine del progetto
          </span>
          <h1 className="text-display font-extrabold tracking-tight text-content-primary md:text-[40px]">
            Chi sviluppa {SITE_CONFIG.productName}
          </h1>
        </header>

        <Card padding="lg" className="space-y-4 border-border-subtle bg-white">
          <h2 className="text-heading-2 font-bold text-content-primary">
            Stefano Perna, farmacista
          </h2>
          <p className="text-body-md leading-relaxed text-content-secondary">
            LabGale è un progetto indipendente ideato e sviluppato da Stefano
            Perna, farmacista che si occupa direttamente del laboratorio
            galenico. L'esperienza professionale guida la scelta delle
            funzionalità e l'evoluzione del software.
          </p>
          <p className="text-body-md leading-relaxed text-content-secondary">
            Il progetto è gratuito e open source per scelta personale. Per
            approfondire la licenza, la condivisione del codice e lo stato dei
            collegamenti al repository, consulta la pagina{" "}
            <Link href="/perche-gratuito" className="font-semibold text-brand-700 hover:underline">
              Il progetto open source
            </Link>
            .
          </p>
        </Card>

        <Card padding="lg" className="space-y-3 border-border-subtle bg-white">
          <h2 className="text-heading-3 font-bold text-content-primary">
            Contatti
          </h2>
          <p className="text-body-md text-content-secondary">
            Per informazioni sul progetto puoi scrivere a:
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="font-semibold text-brand-700 hover:underline"
          >
            {SITE_CONFIG.contact.email}
          </a>
        </Card>
      </div>
    </div>
  );
}
