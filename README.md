# Sito LabGale

Sito informativo del progetto LabGale, realizzato con Next.js App Router ed esportazione statica per Cloudflare Pages.

---

## 📋 Indice della Guida

1. [Requisiti di Sistema](#1-requisiti-di-sistema)
2. [Installazione delle Dipendenze](#2-installazione-delle-dipendenze)
3. [Avvio in Locale (Ambiente di Sviluppo)](#3-avvio-in-locale-ambiente-di-sviluppo)
4. [Build e Compilazione per la Produzione](#4-build-e-compilazione-per-la-produzione)
5. [Guida al Deploy (Messa Online)](#5-guida-al-deploy-messa-online)
6. [Mappa e Struttura del Progetto](#6-mappa-e-struttura-del-progetto)
7. [Come e Dove Modificare i Contenuti](#7-come-e-dove-modificare-i-contenuti)
8. [Modifica del Tema Visivo e dei Colori](#8-modifica-del-tema-visivo-e-dei-colori)
9. [Pubblicazione delle informazioni sulle funzionalità](#9-pubblicazione-delle-informazioni-sulle-funzionalit%C3%A0)
10. [Gestione dei File Scaricabili e delle Release](#10-gestione-dei-file-scaricabili-e-delle-release)
11. [Gestione delle Immagini e degli Screenshot](#11-gestione-delle-immagini-e-degli-screenshot)
12. [Gestione SEO e Metadati](#12-gestione-seo-e-metadati)
13. [Verifiche locali](#13-verifiche-locali)

---

## 1. Requisiti di Sistema

Per installare le dipendenze ed eseguire la build:
- **Node.js** 22.23.5 (requisito dichiarato: Node 22.13.0 o successivo, sempre nel ramo 22.x; versione fissata in `.node-version`)
- **npm**, incluso in Node.js
- **Stack**: Next.js 16.4.6, React 19.3.1, Tailwind CSS 3.4.19 e TypeScript 5.9.3
- **Lint**: ESLint 9.39.5 con configurazione flat

---

## 2. Installazione delle Dipendenze

Apri il terminale nella cartella del progetto ed esegui:

```bash
npm ci
```

Tutte le librerie necessarie (Next.js, React, Tailwind CSS, TypeScript) verranno scaricate automaticamente.

---

## 3. Avvio in Locale (Ambiente di Sviluppo)

Per avviare il server locale con ricaricamento in tempo reale delle modifiche (Hot Reload):

```bash
npm run dev
```

Apri il tuo browser preferito e visita l'indirizzo:
👉 **[http://localhost:3000](http://localhost:3000)**

Ogni volta che salvi un file, la pagina nel browser si aggiornerà automaticamente.

---

## 4. Build e Compilazione per la Produzione

Prima di pubblicare il sito, verifica che la compilazione di produzione non contenga errori eseguendo:

```bash
npm run build
```

Questo comando genera l'esportazione statica nella cartella `out/`, configurata con `output: "export"` in `next.config.mjs`.
Il progetto usa Next.js 16 e Turbopack, attivo per impostazione predefinita nelle build di produzione.

---

## 5. Guida al Deploy (Messa Online)

Il deploy attualmente in uso è Cloudflare Pages con esportazione statica. Per configurare o verificare il progetto nella dashboard Cloudflare:

1. In **Workers & Pages**, seleziona il progetto Pages collegato al repository del sito.
2. Usa `npm run build` come comando di build e `out` come directory degli artefatti.
3. Mantieni la configurazione Git e il dominio attualmente collegati; il sito usa `public/_redirects` per i reindirizzamenti.
4. Verifica una build tramite preview prima di pubblicare. Questa guida non autorizza il deploy in produzione.

Il repository fissa Node.js tramite `.node-version`; Cloudflare Pages deve
usare la build image v3 (o comunque rispettare quel file). Se nel progetto
Cloudflare è impostato `NODE_VERSION`, mantenerlo a `22.23.5`. Il comando di
build resta `npm run build` e la directory di output resta `out`.

#### Variabili d'ambiente per Cloudflare Pages

Imposta le variabili in **Workers & Pages → progetto Pages → Settings →
Variables and Secrets → Production**. Le variabili `NEXT_PUBLIC_*` vengono
inserite nel bundle statico durante la build: i loro valori sono pubblici e
non devono essere usati per credenziali riservate.

| Variabile | Quando impostarla | Utilizzo |
|---|---|---|
| `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` | Obbligatoria in Production | Token Web Analytics del beacon manuale Cloudflare. Copialo dalla configurazione del sito Web Analytics associato al dominio. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Necessaria se si vuole abilitare l'invio del modulo Contatti | Access key Web3Forms usata dal modulo per inviare i messaggi. Se assente, il modulo mostra il recapito email alternativo. |
| `NODE_VERSION` | Facoltativa, solo se la build non applica `.node-version` | Impostare `22.23.5`; il progetto contiene già `.node-version` con questa versione. |

Non aggiungere un token GitHub: le release sono lette dall'API pubblica senza
autenticazione. Le build Preview non richiedono il token Analytics: il beacon è
limitato ai domini di produzione `labgale.it` e `www.labgale.it`.

### Cloudflare Web Analytics

Il beacon ufficiale è inserito dal layout globale tramite
`src/components/analytics/CloudflareWebAnalytics.tsx`. Si carica soltanto
nelle build di produzione aperte su `labgale.it` o `www.labgale.it`;
localhost, ambienti di sviluppo, anteprime `*.pages.dev` e altri host sono
esclusi anche quando servono una build di produzione. Il valore viene letto da
`NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` al momento della build; in assenza
della variabile sul dominio di produzione, il beacon non viene caricato e
viene registrato un errore in console.

Il beacon rileva automaticamente la navigazione client-side: non aggiungere
invii manuali per ogni cambio di pagina. In Cloudflare verificare che
l'iniezione automatica sia disattivata sia per la zona sia per il progetto
Pages, per evitare duplicazioni o caricamenti sulle anteprime. Verificare anche
eventuali filtri geografici e che la Content Security Policy consenta lo
script `https://static.cloudflareinsights.com/beacon.min.js` e, per
l'inserimento manuale, le connessioni a `https://cloudflareinsights.com`
(vedi [documentazione Cloudflare](https://developers.cloudflare.com/web-analytics/faq/#what-do-i-need-to-add-to-my-content-security-policy-csp)).

Nella dashboard Cloudflare, aprire **Web Analytics** e usare **Add a site** per registrare il dominio configurato per il beacon. In **Manage site** verificare l'hostname e che il beacon usi la configurazione esistente. Per un progetto Pages mantenere disattivata l'iniezione automatica, dato che il sito carica il beacon manualmente.

Dopo un deploy autorizzato, controllare nella scheda Network del browser che
venga caricato un solo beacon e che le richieste a `/cdn-cgi/rum` siano inviate
anche navigando tra pagine e usando indietro/avanti. Verificare poi i dati nella
dashboard Cloudflare: possono comparire con ritardo o essere influenzati da
filtri, blocchi del browser e condizioni di rete. Una prova locale non
conferma la ricezione effettiva nella dashboard.

La dashboard Web Analytics fornisce visite e visualizzazioni di pagina,
pagine più visitate, provenienza (host referer) e paese. Sono inoltre
disponibili dimensioni aggregate per browser, sistema operativo e tipo di
dispositivo. La copertura può variare in base al traffico e ai filtri
configurati. Consultare la [definizione delle metriche](https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/)
e le [dimensioni disponibili](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/).
Web Analytics non fornisce i conteggi dei download del gestionale.
Prima del rilascio, verificare anche con il consulente privacy le basi
giuridiche e le garanzie per eventuali trasferimenti, in relazione agli
accordi effettivamente applicabili con Cloudflare.

Non è presente un banner di consenso per cookie analitici: la configurazione
attuale usa Cloudflare Web Analytics, che dichiara di non usare cookie o
storage del browser. Verificare nuovamente informativa e consenso se vengono
aggiunti strumenti diversi o se cambia la configurazione del beacon.

---

## 6. Mappa e Struttura del Progetto

Il codice è organizzato in modo pulito affinché anche chi non è uno sviluppatore professionista possa orientarsi subito:

```text
sito_gestionale_laboratorio/
├── public/                       # File statici serviti direttamente dal web
│   ├── assets/
│   │   └── screenshots/          # Inserisci qui gli screenshot reali dell'app
│   ├── robots.txt                # Istruzioni per i motori di ricerca
│   └── _redirects                # Redirect permanenti per Cloudflare Pages
│
├── src/
│   ├── config/                   # ⚙️ CONFIGURAZIONI GLOBALI (Single Source of Truth)
│   │   ├── site.config.ts        # Metadati, CTA e recapiti
│   │   ├── navigation.config.ts  # Voci dei menu header e footer
│   │   └── github.config.ts      # Repository ufficiale, da configurare quando sarà pubblico
│   │
│   ├── data/                     # 📊 DATI E CONTENUTI STRUTTURATI
│   │   ├── features.data.ts      # Aree funzionali pubblicate
│   │   ├── faq.data.ts           # Domande e risposte frequenti
│   │   └── guides.data.ts        # Guide verificate e scaletta interna delle guide future
│   │
│   ├── components/               # 🧩 COMPONENTI RIUTILIZZABILI
│   │   ├── layout/               # Header, Footer
│   │   ├── ui/                   # Button, Card, Badge, SectionHeading, Icons
│   │   ├── sections/             # Hero, FeaturesGrid, AppMockup, FinalCta
│   │   ├── downloads/            # Release GitHub caricate a runtime
│   │   ├── guides/               # Blocchi guida e copia comandi
│   │   ├── analytics/            # Beacon manuale Cloudflare Web Analytics
│   │   └── seo/                  # StructuredData (Schema.org JSON-LD)
│   │
│   ├── app/                      # 🌐 PAGINE E ROTTE DEL SITO (Next.js 16 App Router)
│   │   ├── layout.tsx            # Struttura comune (Head, Header, Footer)
│   │   ├── page.tsx              # Homepage
│   │   ├── software/page.tsx     # Panoramica del software
│   │   ├── funzionalita/         # Indice e dettagli delle funzionalità pubblicate
│   │   ├── scarica/page.tsx      # Release e download GitHub
│   │   ├── perche-gratuito/      # Pagina Il progetto open source (URL mantenuto)
│   │   ├── assistenza/           # FAQ e guide per sistema operativo
│   │   │   └── guide/[slug]/     # Dettaglio statico delle guide pubblicate
│   │   ├── chi-siamo/page.tsx    # Origine del progetto
│   │   ├── contatti/page.tsx     # Modulo di contatto
│   │   ├── privacy/page.tsx      # Privacy Policy GDPR
│   │   ├── termini/page.tsx      # Termini di utilizzo
│   │   └── sitemap.ts            # Sitemap generata durante la build statica
│   │
│   └── styles/
│       └── globals.css           # Variabili di colore (Verde Flet) e token Dark Mode
│
├── tailwind.config.ts            # Setup stili Tailwind (Segoe UI, scala 8px)
├── .node-version                 # Node.js 22.23.5
├── eslint.config.mjs             # ESLint 9 flat config
├── package.json                  # Dipendenze, requisiti Node e comandi
├── package-lock.json             # Lockfile npm per installazioni riproducibili
└── README.md                     # Questa guida
```

---

## 7. Come e Dove Modificare i Contenuti

Non è necessario modificare il codice HTML delle singole pagine per cambiare testi o informazioni! Quasi tutti i contenuti si trovano in file di dati semplici da leggere:

| Se desideri modificare: | Apri il file: |
| :--- | :--- |
| **Nome, descrizione e recapiti** | `src/config/site.config.ts` |
| **Voci del menu o del footer** | `src/config/navigation.config.ts` |
| **Repository GitHub ufficiale** | `src/config/github.config.ts` |
| **Descrizione delle funzionalità** | `src/data/features.data.ts` |
| **Domande frequenti (FAQ)** | `src/data/faq.data.ts` |
| **Guide verificate e scaletta non pubblicata** | `src/data/guides.data.ts` |
| **Recupero release e asset** | `src/lib/github/releases.ts` |

---

## 8. Modifica del Tema Visivo e dei Colori

Il colore primario dell'applicazione è il **Verde Flet**. Se desideri modificare le tonalità cromatiche, apri:
👉 `src/styles/globals.css`

Troverai le variabili CSS:
```css
:root {
  --brand-600: #0E7052; /* Colore verde primario pulsanti ed evidenziazioni */
  --brand-700: #0A533D; /* Verde scuro per hover e stati attivi */
  --brand-50:  #F0FDF4; /* Verde chiarissimo per sfondi e badge */
}
```
Modificando questi valori esadecimali, l'intero sito assumerà istantaneamente la nuova combinazione di colori.

---

## 9. Pubblicazione delle informazioni sulle funzionalità

Pubblica una funzionalità soltanto dopo aver verificato il comportamento
effettivo nel gestionale e averne concordato la disponibilità per una release.
Descrizioni, nomi delle schermate, procedure e requisiti devono corrispondere
al software; non usare testi segnaposto o confronti con altri prodotti.

---

## 10. Release, download e conteggi GitHub

Il repository ufficiale del gestionale non è ancora configurato. Quando sarà
pubblico, impostare una sola volta `name` in `src/config/github.config.ts`
(owner già impostato su `LabGale`). Non collegare repository o release di
sviluppo.

La pagina `/scarica` interroga dal browser l'endpoint pubblico GitHub
`/repos/{owner}/{repo}/releases/latest`, senza token o backend, e mostra solo
asset della release stabile corrente riconosciuti per sistema operativo. Le
informazioni su versione, data, nome asset, dimensione e digest SHA-256
provengono dai metadati ufficiali; se GitHub non pubblica un digest, la pagina
lo dichiara invece di inventarlo. La cache in memoria e la deduplicazione delle
richieste riducono le chiamate ripetute; richieste anonime GitHub hanno limiti
di frequenza, che la pagina segnala.

GitHub espone `download_count` per asset nella [REST API ufficiale](https://docs.github.com/en/rest/releases/assets?apiVersion=2026-03-10).
Per controllare internamente i conteggi per file, sistema operativo e release,
consultare la pagina Releases del repository oppure l'API, raggruppando gli
asset per nome e release. Il sito non mostra i conteggi al pubblico e non
registra clic sui pulsanti. Ogni nuova release stabile compare automaticamente
senza un deploy del sito.

---

## 11. Anteprima dell'interfaccia

`AppMockup.tsx` è un mockup illustrativo realizzato con dati dimostrativi e
non uno screenshot del software. Non presentarlo come schermata reale; per
aggiungere screenshot, usa immagini verificate e descrizioni accessibili.

---

## 12. Gestione SEO e Metadati

Metadati e dati strutturati sono in `src/app/layout.tsx` e
`src/components/seo/StructuredData.tsx`. La sitemap viene generata da
`src/app/sitemap.ts` e include le funzionalità e le sole guide pubblicate.
Mantieni titolo, descrizione, autore e sistemi operativi coerenti con le
informazioni effettivamente disponibili.

---

## 13. Verifiche locali

Esegui `npm ci`, `npm run typecheck`, `npm run lint` e `npm run build`. Il
typecheck genera prima i tipi di route con `next typegen`; il lint usa ESLint 9
con la configurazione flat `eslint.config.mjs`. La build deve completare
l'esportazione statica; prima di pubblicare, controlla link interni, sitemap,
guide, layout mobile e desktop e i redirect Cloudflare Pages.

---

Il progetto è sviluppato individualmente da Stefano Perna. Per informazioni
usa l'indirizzo pubblicato nella pagina Contatti; non è previsto un servizio
continuativo di assistenza tecnica.
