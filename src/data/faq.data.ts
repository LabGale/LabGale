export interface FaqItem {
  question: string;
  answer: string;
  category: "prodotto" | "installazione" | "normativa" | "costi";
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: "prodotto",
    question: "Chi sviluppa LabGale?",
    answer:
      "LabGale è un progetto indipendente ideato e sviluppato da Stefano Perna, farmacista che si occupa direttamente del laboratorio galenico.",
  },
  {
    category: "costi",
    question: "LabGale è gratuito?",
    answer:
      "Sì. Il progetto è distribuito gratuitamente per scelta personale del suo autore. La gestione di infrastrutture o servizi di terze parti, se scelti dalla farmacia, può avere condizioni proprie.",
  },
  {
    category: "prodotto",
    question: "Quale licenza è prevista per il progetto?",
    answer:
      "La licenza scelta è la GNU Affero General Public License versione 3 (AGPL-3.0). Il repository pubblico ufficiale e il relativo file di licenza saranno collegati quando saranno disponibili; il sito non indirizza a repository di sviluppo.",
  },
  {
    category: "prodotto",
    question: "Come vengono salvati i dati del gestionale?",
    answer:
      "LabGale utilizza MongoDB. Il database può essere locale oppure remoto, secondo la configurazione predisposta dalla farmacia. Più postazioni devono collegarsi allo stesso database centrale se devono condividere gli stessi dati.",
  },
  {
    category: "installazione",
    question: "Quali sistemi operativi e pacchetti sono disponibili?",
    answer:
      "La disponibilità dipende dalle release stabili effettivamente pubblicate. La pagina Download mostra soltanto gli asset presenti nella release corrente, con le informazioni di architettura e formato disponibili.",
  },
  {
    category: "installazione",
    question: "L'installazione comprende MongoDB?",
    answer:
      "Su Windows l'installer pubblico può scaricare e installare MongoDB se l'opzione corrispondente viene selezionata e il database non è già presente. I pacchetti macOS e Linux non installano MongoDB: il database va predisposto separatamente.",
  },
  {
    category: "installazione",
    question: "Che cosa fare se compare un avviso di sicurezza?",
    answer:
      "Prima di autorizzare l'avvio, verifica che il file provenga dalla release ufficiale e confronta il checksum SHA-256 se è pubblicato. Le guide descrivono le procedure specifiche di Windows e macOS senza disabilitare globalmente le protezioni del sistema.",
  },
  {
    category: "normativa",
    question: "LabGale garantisce la conformità alle Norme di Buona Preparazione?",
    answer:
      "No. LabGale è uno strumento informatico di supporto e non certifica la correttezza o la conformità delle preparazioni. Il farmacista verifica dati, calcoli, procedure e obblighi applicabili secondo la propria responsabilità professionale.",
  },
];
