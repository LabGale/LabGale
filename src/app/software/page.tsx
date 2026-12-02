import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site.config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { AppMockup } from "@/components/sections/AppMockup";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HardDrive, ShieldCheck } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: `Il software | ${SITE_CONFIG.productName}`,
  description:
    "Panoramica di LabGale, software desktop per le attività del laboratorio galenico e configurazione del database MongoDB.",
};

export default function SoftwarePage() {
  return (
    <>
      <div className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <header className="mx-auto max-w-3xl space-y-4 text-center">
            <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-body-sm font-semibold text-brand-700">
              Panoramica del software
            </span>
            <h1 className="text-display font-extrabold tracking-tight text-content-primary md:text-[40px]">
              Un gestionale per il laboratorio galenico
            </h1>
            <p className="text-body-lg leading-relaxed text-content-secondary">
              {SITE_CONFIG.productName} è un'applicazione desktop che raccoglie
              strumenti per organizzare le attività del laboratorio, le
              materie prime, la documentazione e i fogli di lavorazione.
            </p>
          </header>

          <section aria-label="Ambiti del software" className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card padding="lg" className="space-y-3 border-border-subtle bg-white">
              <h2 className="text-heading-3 font-bold text-content-primary">
                Materie prime e documenti
              </h2>
              <p className="text-body-md leading-relaxed text-content-secondary">
                Strumenti per consultare le anagrafiche, registrare le
                movimentazioni e gestire documenti associati alle materie prime.
              </p>
            </Card>
            <Card padding="lg" className="space-y-3 border-border-subtle bg-white">
              <h2 className="text-heading-3 font-bold text-content-primary">
                Lavorazioni galeniche
              </h2>
              <p className="text-body-md leading-relaxed text-content-secondary">
                Funzioni dedicate a procedure, schede tecniche e fogli di
                lavorazione magistrali e officinali.
              </p>
            </Card>
            <Card padding="lg" className="space-y-3 border-border-subtle bg-white">
              <h2 className="text-heading-3 font-bold text-content-primary">
                Configurazione
              </h2>
              <p className="text-body-md leading-relaxed text-content-secondary">
                Il gestionale usa un database MongoDB, che può essere locale o
                remoto in base alla configurazione scelta dalla farmacia.
              </p>
            </Card>
          </section>

          <section className="space-y-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-heading-2 font-bold text-content-primary">
                Interfaccia del gestionale
              </h2>
              <p className="mt-2 text-body-md leading-relaxed text-content-secondary">
                Anteprima illustrativa con dati dimostrativi; non rappresenta
                una schermata acquisita dal software.
              </p>
            </div>
            <AppMockup />
          </section>

          <section className="rounded-xl border border-border-subtle bg-white p-8 shadow-sm md:p-12">
            <SectionHeading
              badge="Database"
              title="MongoDB locale o remoto"
              subtitle="Il gestionale si collega all'istanza MongoDB indicata nella configurazione."
            />
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-heading-3 font-bold text-content-primary">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" />
                  MongoDB locale
                </h3>
                <p className="text-body-md leading-relaxed text-content-secondary">
                  Il database può essere installato sul computer che esegue
                  LabGale. La connessione all'indirizzo locale è la
                  configurazione descritta nelle guide di installazione.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-heading-3 font-bold text-content-primary">
                  <HardDrive className="h-5 w-5 shrink-0 text-brand-600" />
                  MongoDB remoto e più postazioni
                </h3>
                <p className="text-body-md leading-relaxed text-content-secondary">
                  È possibile configurare un database remoto condiviso. La
                  farmacia gestisce la rete, gli accessi, la sicurezza e le
                  copie di backup; non esporre il database direttamente a
                  Internet.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-border-subtle bg-slate-50 p-6 md:p-8">
            <h2 className="text-heading-2 font-bold text-content-primary">
              Release e sistemi operativi
            </h2>
            <p className="mt-3 text-body-md leading-relaxed text-content-secondary">
              La disponibilità effettiva dei pacchetti, delle architetture e
              dei requisiti è indicata per ogni release stabile nella pagina
              Download. Una guida di installazione non implica che sia già
              pubblicato un pacchetto per quel sistema.
            </p>
            <Link
              href="/scarica"
              className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline"
            >
              Consulta release e pacchetti
            </Link>
          </section>
        </div>
      </div>
      <FinalCtaSection />
    </>
  );
}
