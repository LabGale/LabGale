import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site.config";
import { Card } from "@/components/ui/Card";
import { FileText, HelpCircle, ChevronRight } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Guide e domande frequenti",
  description: "Guide di installazione verificate e risposte alle domande frequenti su LabGale.",
};

export default function SupportHubPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 text-body-sm font-semibold text-brand-700 bg-brand-50 border border-brand-200 rounded-full uppercase tracking-wider">
            Documentazione
          </span>
          <h1 className="text-display md:text-[40px] font-extrabold text-content-primary tracking-tight">
            Documentazione {SITE_CONFIG.productName}
          </h1>
          <p className="text-body-lg text-content-secondary leading-relaxed">
            Guide per installare il gestionale e predisporre MongoDB, insieme a informazioni verificate sul progetto.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          
          {/* Guide */}
          <Card padding="lg" hoverable className="bg-white border-border-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h2 className="font-bold text-heading-2 text-content-primary">
                Guide di installazione
              </h2>
              <p className="text-body-md text-content-secondary leading-relaxed">
                Procedure per Windows, macOS e Linux, con i requisiti e la configurazione del database.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border-subtle">
              <Link
                href="/assistenza/guide"
                className="inline-flex items-center text-body-md font-semibold text-brand-700 hover:text-brand-800"
              >
                <span>Esplora le guide</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </Card>

          {/* FAQ */}
          <Card padding="lg" hoverable className="bg-white border-border-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h2 className="font-bold text-heading-2 text-content-primary">
                Domande Frequenti (FAQ)
              </h2>
              <p className="text-body-md text-content-secondary leading-relaxed">
                Risposte su progetto, release, database e responsabilità professionale.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border-subtle">
              <Link
                href="/assistenza/faq"
                className="inline-flex items-center text-body-md font-semibold text-brand-700 hover:text-brand-800"
              >
                <span>Leggi le FAQ</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </Card>

        </div>

        {/* Direct Contact Banner */}
        <div className="bg-slate-50 border border-border-subtle rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-bold text-heading-3 text-content-primary">
              Non trovi quello che cerchi?
            </h3>
            <p className="text-body-md text-content-secondary mt-1">
              Puoi inviare una richiesta direttamente all'autore del progetto. I tempi di risposta non sono garantiti.
            </p>
          </div>
          <Button href="/contatti" variant="secondary" size="md">
            Contatti
          </Button>
        </div>

      </div>
    </div>
  );
}
