import React from "react";
import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesGrid } from "@/components/sections/FeaturesGrid";
import { WhyFreeTeaser } from "@/components/sections/WhyFreeTeaser";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HardDrive, Monitor, Download } from "@/components/ui/Icons";

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section con Headline, CTA e Mockup */}
      <HeroSection />

      {/* 2. Configurazione e disponibilità */}
      <section className="py-16 md:py-24 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Configurazione"
            title="Gestionale desktop con database configurabile"
            subtitle="Il gestionale utilizza MongoDB, configurabile in locale oppure su un server remoto, in base alle esigenze organizzative della farmacia."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card padding="lg" className="border-border-subtle bg-slate-50/50 space-y-3">
              <div className="w-10 h-10 rounded-md bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center">
                <HardDrive className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-heading-3 text-content-primary">
                Database locale o remoto
              </h3>
              <p className="text-body-md text-content-secondary leading-relaxed">
                Il gestionale può collegarsi a un database MongoDB locale o a un'istanza remota compatibile. La disponibilità dipende dalla configurazione e dall'infrastruttura utilizzata.
              </p>
            </Card>

            <Card padding="lg" className="border-border-subtle bg-slate-50/50 space-y-3">
              <div className="w-10 h-10 rounded-md bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center">
                <Monitor className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-heading-3 text-content-primary">
                Release disponibili
              </h3>
              <p className="text-body-md text-content-secondary leading-relaxed">
                La pagina Download mostra soltanto i pacchetti presenti nella release stabile corrente.
              </p>
              <Link href="/scarica" className="inline-flex items-center text-body-sm font-semibold text-brand-700 hover:text-brand-800">
                Verifica le release
              </Link>
            </Card>

            <Card padding="lg" className="border-border-subtle bg-slate-50/50 space-y-3">
              <div className="w-10 h-10 rounded-md bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center">
                <Download className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-heading-3 text-content-primary">
                Collegamenti a servizi esterni
              </h3>
              <p className="text-body-md text-content-secondary leading-relaxed">
                Il download dai provider e la consultazione di fonti online dipendono dalla connessione e dalla disponibilità dei servizi esterni.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Aree principali delle funzionalità */}
      <FeaturesGrid />

      {/* 4. Il progetto open source */}
      <WhyFreeTeaser />

      {/* 5. Release */}
      <FinalCtaSection />
    </div>
  );
}
