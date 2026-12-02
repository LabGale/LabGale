/**
 * CONFIGURAZIONE CENTRALE DEL SITO
 * 
 * Questo è il punto unico in cui modificare:
 * - Il nome e i metadati generali del software
 * - I testi e percorsi delle Call to Action (CTA)
 * - I dati di contatto e i placeholder legali
 * - I metadati generali del sito
 */

export interface SiteConfig {
  productName: string;
  shortName: string;
  tagline: string;
  subheadline: string;
  description: string;
  url: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  contact: {
    email: string;
    pec: string;
    phone: string;
    supportUrl: string;
  };
  company: {
    legalName: string;
    vatNumber: string;
    address: string;
    city: string;
    country: string;
  };
  positioning: {
    isFree: boolean;
    freeStatement: string;
    desktopNotice: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  productName: "LabGale",
  shortName: "LabGale",

  tagline: "Il gestionale desktop dedicato al laboratorio galenico.",
  subheadline: "Uno strumento per organizzare le attività del laboratorio: materie prime, lavorazioni, documenti e strumenti di supporto.",
  description: "LabGale è un software gestionale gratuito e indipendente per il laboratorio galenico di farmacia, ideato e sviluppato da Stefano Perna.",
  // URL del sito (da aggiornare in fase di deploy con il dominio finale)
  url: "https://www.labgale.it",

  // Call to Action primarie e secondarie configurabili
  primaryCta: {
    label: "Verifica le release",
    href: "/scarica",
  },
  secondaryCta: {
    label: "Scopri il gestionale",
    href: "/software",
  },

  // Canali di contatto
  contact: {
    email: "info@labgale.it",
    pec: "", // inserire l'indirizzo PEC reale (es. nome@pec.labgale.it) quando è attivo
    phone: "",
    supportUrl: "/assistenza",
  },

  // Informazioni del titolare
  company: {
    legalName: "Stefano Perna",
    vatNumber: "",
    address: "",
    city: "Rovereto",
    country: "Italia",
  },

  // Dichiarazioni di posizionamento verificate
  positioning: {
    isFree: true,
    freeStatement: "Il software è distribuito gratuitamente per scelta del suo autore.",
    desktopNotice: "La disponibilità dei pacchetti e le architetture sono indicate nelle release. MongoDB va predisposto secondo la configurazione scelta.",
  },
};
