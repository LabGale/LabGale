export type GuideBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; label: string; language: "bash" | "powershell"; code: string }
  | { type: "note"; title: string; text: string; tone?: "info" | "warning" }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "link"; label: string; href: string };

export interface GuideSection {
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  summary: string;
  sections: GuideSection[];
}

export const PLANNED_GUIDES = [
  { slug: "configurazione-iniziale", title: "Configurazione iniziale" },
  { slug: "mongodb-locale-remoto", title: "MongoDB locale e remoto" },
  { slug: "uso-multi-postazione", title: "Utilizzo da più postazioni" },
  { slug: "backup-ripristino", title: "Backup e ripristino" },
  { slug: "aggiornamento-software", title: "Aggiornamento del software" },
  { slug: "registrazione-materie-prime", title: "Registrazione delle materie prime" },
  { slug: "caricamento-ddt", title: "Caricamento multiplo da DDT" },
  { slug: "certificati-analisi", title: "Gestione dei certificati di analisi" },
  { slug: "fogli-lavorazione", title: "Fogli di lavorazione" },
  { slug: "procedure-schede-tecniche", title: "Procedure e schede tecniche" },
  { slug: "preventivi-tariffazione", title: "Preventivi e tariffazione" },
  { slug: "stampa-etichette", title: "Stampa delle etichette" },
  { slug: "gestione-giacenze", title: "Gestione delle giacenze" },
] as const;

export const GUIDES: GuideArticle[] = [
  {
    slug: "installazione-windows",
    title: "Installare LabGale su Windows",
    summary:
      "Procedura per il pacchetto NSIS pubblicato nella release ufficiale, con indicazioni su MongoDB, primo avvio, aggiornamento e disinstallazione.",
    sections: [
      {
        heading: "1. Verifica del pacchetto e dell'architettura",
        blocks: [
          {
            type: "paragraph",
            text: "Apri la pagina Download e usa soltanto un installer .exe presente nella release stabile corrente. L'installer Windows documentato è destinato a Windows 10 o 11 a 64 bit; non usare un pacchetto di sviluppo o un installer offline non pubblicato nella release.",
          },
          {
            type: "paragraph",
            text: "La pagina Download mostra dimensione e checksum quando sono presenti nei metadati della release. Dopo aver scaricato il file, confronta il valore SHA-256 prima di avviarlo.",
          },
          {
            type: "code",
            label: "PowerShell: calcolare SHA-256",
            language: "powershell",
            code: 'Get-FileHash -LiteralPath "$HOME\\Downloads\\LabGale-X.Y.Z-Setup.exe" -Algorithm SHA256',
          },
          {
            type: "note",
            title: "Checksum non pubblicato",
            text: "Se la pagina Download indica che il checksum non è stato pubblicato, non esiste un valore ufficiale con cui completare questo confronto. Non considerare il nome del file una verifica d'integrità.",
            tone: "warning",
          },
        ],
      },
      {
        heading: "2. Avvio dell'installer e avvisi di sicurezza",
        blocks: [
          {
            type: "paragraph",
            text: "Avvia il file verificato. L'installer NSIS richiede privilegi di amministratore. Windows SmartScreen può mostrare un avviso se l'eseguibile non è firmato o non ha ancora una reputazione consolidata.",
          },
          {
            type: "list",
            items: [
              "Prima di autorizzare l'avvio, verifica che il file provenga dalla release GitHub ufficiale e, se disponibile, che il checksum corrisponda.",
              "Se il file non supera il controllo o la provenienza non è chiara, annulla l'installazione.",
              "Un avviso di SmartScreen non è una prova che il file sia sicuro: valuta l'eventuale scelta di proseguire solo dopo le verifiche.",
            ],
          },
        ],
      },
      {
        heading: "3. Installazione di LabGale e MongoDB",
        blocks: [
          {
            type: "paragraph",
            text: "Segui le pagine dell'installer. Il pacchetto pubblico è la variante online: MongoDB non è incorporato nell'installer e il suo download è necessario soltanto se scegli di installare il database locale e non è già presente.",
          },
          {
            type: "list",
            items: [
              "Installa LabGale sul computer che userà il gestionale.",
              "Nella pagina dei componenti puoi selezionare «MongoDB locale» sul computer che ospiterà il database. L'opzione è facoltativa; non selezionarla sui computer client che si collegheranno a un database centrale.",
              "Se MongoDB è già installato come servizio Windows «MongoDB», l'installer lo rileva e non lo reinstalla né modifica i database.",
              "Se il download del componente MongoDB non riesce, l'installer propone di riprovare o annullare. Non avvia l'installazione del gestionale se il passaggio selezionato non può essere completato.",
            ],
          },
          {
            type: "note",
            title: "Variante offline",
            text: "La variante offline che incorpora l'MSI MongoDB è destinata a installazioni interne e non va cercata o scaricata dal sito pubblico. Usa solo gli asset presenti nella release ufficiale.",
            tone: "info",
          },
        ],
      },
      {
        heading: "4. Primo avvio e connessione al database",
        blocks: [
          {
            type: "paragraph",
            text: "Al primo avvio LabGale verifica la connessione al database. Se non trova una configurazione utilizzabile, mostra «Configurazione iniziale». Per MongoDB locale l'indirizzo predefinito è:",
          },
          {
            type: "code",
            label: "URI MongoDB locale",
            language: "powershell",
            code: "mongodb://localhost:27017/",
          },
          {
            type: "paragraph",
            text: "In una farmacia con più postazioni, configura un solo database centrale e usa il relativo URI su ogni installazione. La configurazione e la sicurezza della rete restano responsabilità della farmacia; non esporre la porta MongoDB a Internet.",
          },
          {
            type: "paragraph",
            text: "Se il database è stato configurato dopo l'installazione, avvia nuovamente LabGale e completa la configurazione iniziale. Le credenziali MongoDB vengono salvate nell'archivio credenziali di Windows.",
          },
        ],
      },
      {
        heading: "5. Aggiornamento e disinstallazione",
        blocks: [
          {
            type: "paragraph",
            text: "Per aggiornare, scarica e verifica l'installer della nuova release e installalo sopra la versione esistente. L'installer chiude LabGale se necessario e aggiorna i file dell'applicazione; non rimuove MongoDB, i database o i dati dell'utente.",
          },
          {
            type: "paragraph",
            text: "Per disinstallare, usa la voce LabGale in «App e funzionalità» di Windows. La disinstallazione rimuove il gestionale, ma lascia MongoDB e i dati al loro posto. Prima di disinstallare o cambiare computer, verifica di disporre di un backup leggibile.",
          },
        ],
      },
      {
        heading: "6. Problemi comuni",
        blocks: [
          {
            type: "table",
            headers: ["Sintomo", "Verifica"],
            rows: [
              ["SmartScreen blocca l'installer", "Controlla origine e SHA-256. Se il controllo non coincide o il pacchetto non è nella release, non avviarlo."],
              ["MongoDB non si avvia", "In PowerShell amministrativo esegui Get-Service MongoDB e controlla il registro eventi o il log MongoDB."],
              ["La configurazione iniziale non si connette", "Verifica che il servizio MongoDB sia attivo e che URI, porta e credenziali siano corretti."],
              ["Il client non raggiunge il database centrale", "Verifica nome host, rete, autenticazione e firewall locale. Non aprire la porta del database verso Internet."],
              ["L'installer non scarica MongoDB", "La variante pubblica necessita di Internet solo quando deve scaricare il server. Installa MongoDB separatamente da una fonte ufficiale oppure annulla e chiedi indicazioni all'amministratore."],
            ],
          },
          {
            type: "link",
            label: "Pagina Download e release",
            href: "/scarica",
          },
        ],
      },
    ],
  },
  {
    slug: "installazione-macos",
    title: "Installare LabGale su macOS",
    summary:
      "Installazione del DMG, verifica di Gatekeeper e predisposizione separata di MongoDB Community tramite Homebrew.",
    sections: [
      {
        heading: "1. Verifica di architettura e release",
        blocks: [
          {
            type: "paragraph",
            text: "La build macOS attualmente documentata dal progetto gestionale è per Apple Silicon (arm64); non include una slice Intel x86_64. Controlla il nome dell'asset e le note della release prima di scaricarlo.",
          },
          {
            type: "code",
            label: "Terminale: verificare l'architettura",
            language: "bash",
            code: "uname -m",
          },
          {
            type: "list",
            items: [
              "Il risultato arm64 indica un Mac Apple Silicon.",
              "Il risultato x86_64 indica un Mac Intel: procedi solo se la release pubblica un pacchetto esplicitamente compatibile.",
              "Scarica il DMG solo dalla release stabile ufficiale e verifica il checksum SHA-256 se pubblicato.",
            ],
          },
          {
            type: "code",
            label: "Terminale: calcolare SHA-256 del DMG",
            language: "bash",
            code: 'shasum -a 256 "$HOME/Downloads/LabGale-X.Y.Z-macOS-arm64.dmg"',
          },
        ],
      },
      {
        heading: "2. Installazione del DMG",
        blocks: [
          {
            type: "list",
            items: [
              "Apri il DMG scaricato e verificato.",
              "Trascina LabGale.app nella cartella Applicazioni. Se il pacchetto della release contiene altre applicazioni, fai riferimento alle relative note.",
              "Espelli l'immagine disco dopo aver completato la copia.",
            ],
          },
          {
            type: "paragraph",
            text: "Il DMG non installa MongoDB. Il database deve essere configurato separatamente prima di poter usare LabGale.",
          },
        ],
      },
      {
        heading: "3. Avvisi Gatekeeper",
        blocks: [
          {
            type: "paragraph",
            text: "Se macOS segnala che l'app proviene da uno sviluppatore non identificato o non può essere verificata, non disabilitare Gatekeeper né modificare le impostazioni di sicurezza globali. Prima controlla di aver scaricato l'asset ufficiale e confronta il checksum, se disponibile.",
          },
          {
            type: "list",
            items: [
              "Prova ad aprire l'app una volta dal Finder.",
              "Se la provenienza è stata verificata e decidi di autorizzarla, apri Impostazioni di Sistema > Privacy e Sicurezza e usa «Apri comunque» per quella specifica app.",
              "Se il pulsante non compare o il controllo non è superato, non aggirare l'avviso: contatta l'autore.",
            ],
          },
          {
            type: "link",
            label: "Istruzioni Apple per aprire un'app non notarizzata",
            href: "https://support.apple.com/it-it/102445",
          },
        ],
      },
      {
        heading: "4. Installazione di Homebrew e MongoDB",
        blocks: [
          {
            type: "paragraph",
            text: "LabGale richiede MongoDB 4.2 o successivo. La procedura ufficiale di MongoDB per macOS usa il tap Homebrew mongodb/brew. Se Homebrew non è installato, puoi usare il comando del sito ufficiale riportato qui sotto: lo script illustra le operazioni e chiede conferma prima di proseguire.",
          },
          {
            type: "code",
            label: "Homebrew: installazione dal sito ufficiale",
            language: "bash",
            code: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"',
          },
          {
            type: "code",
            label: "Homebrew: installare MongoDB Community e avviare il servizio",
            language: "bash",
            code: "brew tap mongodb/brew\nbrew install mongodb-community\nbrew services start mongodb-community",
          },
          {
            type: "paragraph",
            text: "Il comando brew services avvia MongoDB in background per l'utente e lo configura per l'avvio al login. Il pacchetto Community corrente è soggetto agli aggiornamenti del repository Homebrew; controlla i requisiti della release di LabGale prima di aggiornare MongoDB.",
          },
          {
            type: "code",
            label: "Homebrew: stato del servizio e risposta del database",
            language: "bash",
            code: "brew services list\nmongosh --quiet --eval 'db.runCommand({ ping: 1 })'",
          },
          {
            type: "note",
            title: "Verifica",
            text: "Il servizio deve risultare started e il comando mongosh deve restituire ok: 1. Se mongosh non è disponibile, consulta la documentazione MongoDB per installare la shell.",
            tone: "info",
          },
          {
            type: "link",
            label: "Documentazione MongoDB Community per macOS",
            href: "https://www.mongodb.com/docs/manual/administration/install-community-macos/",
          },
          {
            type: "link",
            label: "Sistemi operativi supportati da MongoDB Community",
            href: "https://www.mongodb.com/docs/community-platform-support/",
          },
          {
            type: "link",
            label: "Sito ufficiale Homebrew",
            href: "https://brew.sh/",
          },
        ],
      },
      {
        heading: "5. Primo avvio e configurazione",
        blocks: [
          {
            type: "paragraph",
            text: "Avvia LabGale da Applicazioni. Se non trova un database locale raggiungibile, mostra «Configurazione iniziale». Per un MongoDB locale usa l'URI:",
          },
          {
            type: "code",
            label: "URI MongoDB locale",
            language: "bash",
            code: "mongodb://localhost:27017/",
          },
          {
            type: "paragraph",
            text: "Per un database remoto, inserisci l'URI fornito dall'amministratore della farmacia. Le credenziali vengono conservate nel Portachiavi di macOS; non inserirle in documenti condivisi o comandi salvati.",
          },
        ],
      },
      {
        heading: "6. Aggiornamento, rimozione e problemi comuni",
        blocks: [
          {
            type: "list",
            items: [
              "Per aggiornare, scarica il DMG della nuova release, verifica il checksum se disponibile e sostituisci l'applicazione in Applicazioni. Il database non viene aggiornato o rimosso dal DMG.",
              "Per rimuovere LabGale, sposta l'app nel Cestino. MongoDB e i database sono separati e restano sul Mac; rimuovili solo se intendi farlo e hai verificato i backup.",
              "Se MongoDB non è attivo, controlla brew services list e prova brew services start mongodb-community.",
              "Se mongosh non si connette, controlla la porta locale 27017, l'indirizzo e i log indicati dalla configurazione Homebrew.",
              "Se Gatekeeper blocca l'app, ripeti le verifiche di provenienza e usa la procedura Apple solo per l'app verificata.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "installazione-linux",
    title: "Installare LabGale su Linux",
    summary:
      "Uso dei pacchetti AppImage o tar.gz quando pubblicati, verifica delle dipendenze e installazione separata di MongoDB dai repository ufficiali.",
    sections: [
      {
        heading: "1. Distribuzioni, architetture e pacchetto",
        blocks: [
          {
            type: "paragraph",
            text: "Usa soltanto l'asset Linux presente nella release stabile e verifica che corrisponda all'architettura del computer. Il processo di build attuale genera pacchetti per x86_64 e aarch64; altre architetture non sono considerate verificate. La build viene controllata principalmente su Debian e Ubuntu: per altre distribuzioni non è garantita la compatibilità.",
          },
          {
            type: "code",
            label: "Terminale: verificare l'architettura",
            language: "bash",
            code: "uname -m",
          },
          {
            type: "paragraph",
            text: "La pagina Download mostra solo i formati caricati nella release: l'AppImage è opzionale e potrebbe non essere presente. Se disponibile, verifica il checksum pubblicato prima di eseguirla.",
          },
          {
            type: "code",
            label: "Terminale: calcolare SHA-256",
            language: "bash",
            code: 'sha256sum "$HOME/Downloads/LabGale-X.Y.Z-linux-x86_64.AppImage"',
          },
        ],
      },
      {
        heading: "2. Avviare un AppImage",
        blocks: [
          {
            type: "code",
            label: "Terminale: permesso di esecuzione e avvio",
            language: "bash",
            code: 'chmod +x "$HOME/Downloads/LabGale-X.Y.Z-linux-x86_64.AppImage"\n"$HOME/Downloads/LabGale-X.Y.Z-linux-x86_64.AppImage"',
          },
          {
            type: "paragraph",
            text: "L'AppImage non installa MongoDB. Può inoltre richiedere FUSE 2 e librerie di sistema compatibili. Se il messaggio indica che FUSE manca, installa il pacchetto della tua distribuzione indicato dalla documentazione ufficiale di AppImage.",
          },
          {
            type: "table",
            headers: ["Sistema", "Pacchetto FUSE 2 (se necessario)"],
            rows: [
              ["Ubuntu 22.04 e Debian 12", "sudo apt install libfuse2"],
              ["Ubuntu 24.04", "sudo apt install libfuse2t64"],
              ["openSUSE", "sudo zypper install fuse libfuse2"],
            ],
          },
          {
            type: "note",
            title: "Non rimuovere FUSE 3",
            text: "Su sistemi recenti FUSE 3 può essere già installato. Le istruzioni AppImage indicano di affiancare il pacchetto libfuse2, non di rimuovere o sostituire i pacchetti FUSE esistenti.",
            tone: "warning",
          },
          {
            type: "link",
            label: "Risoluzione dei problemi FUSE nella documentazione AppImage",
            href: "https://docs.appimage.org/user-guide/troubleshooting/fuse.html",
          },
        ],
      },
      {
        heading: "3. Usare il pacchetto tar.gz, se pubblicato",
        blocks: [
          {
            type: "paragraph",
            text: "Se la release pubblica il pacchetto tar.gz standard invece dell'AppImage, estrailo in una cartella dell'utente e avvia lo script di installazione incluso. Lo script registra l'app nel menu dell'utente, ma i file devono rimanere nella stessa cartella dopo l'installazione.",
          },
          {
            type: "code",
            label: "Terminale: estrarre e registrare il pacchetto tar.gz",
            language: "bash",
            code: 'mkdir -p "$HOME/Applications"\ntar -xzf "$HOME/Downloads/LabGale-X.Y.Z-linux-x64.tar.gz" -C "$HOME/Applications"\n"$HOME/Applications/LabGale/install.sh"',
          },
          {
            type: "note",
            title: "Dipendenze di sistema",
            text: "La build Linux usa componenti GTK, GStreamer, mpv e libsecret. La necessità di pacchetti aggiuntivi può dipendere dal formato distribuito e dalla distribuzione: controlla le note della release e gli errori mostrati dal sistema invece di installare pacchetti non pertinenti.",
            tone: "info",
          },
        ],
      },
      {
        heading: "4. Installare MongoDB Community",
        blocks: [
          {
            type: "paragraph",
            text: "LabGale richiede MongoDB 4.2 o successivo. MongoDB va installato separatamente dal pacchetto Linux. I comandi seguenti aggiungono il repository ufficiale MongoDB 8.0: Ubuntu 24.04 (Noble) supporta amd64 e arm64, mentre Debian 12 (Bookworm) supporta amd64. Per altre versioni, distribuzioni o architetture, consulta la matrice ufficiale prima di procedere.",
          },
          {
            type: "code",
            label: "Ubuntu 24.04: repository e pacchetti ufficiali MongoDB",
            language: "bash",
            code: "sudo apt-get install -y gnupg curl\ncurl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor\necho 'deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu noble/mongodb-org/8.0 multiverse' | sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list\nsudo apt-get update\nsudo apt-get install -y mongodb-org",
          },
          {
            type: "code",
            label: "Debian 12: repository e pacchetti ufficiali MongoDB",
            language: "bash",
            code: "sudo apt-get install -y gnupg curl\ncurl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor\necho 'deb [ arch=amd64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/debian bookworm/mongodb-org/8.0 main' | sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list\nsudo apt-get update\nsudo apt-get install -y mongodb-org",
          },
          {
            type: "paragraph",
            text: "Abilita e avvia il servizio; poi verifica lo stato e la risposta del database. I comandi sudo possono richiedere la password dell'utente amministratore del sistema.",
          },
          {
            type: "code",
            label: "Avvio e verifica di MongoDB",
            language: "bash",
            code: "sudo systemctl enable --now mongod\nsystemctl status mongod --no-pager\nmongosh --quiet --eval 'db.runCommand({ ping: 1 })'",
          },
          {
            type: "note",
            title: "Configurazione di rete",
            text: "Per l'uso da un solo computer, mantieni MongoDB accessibile localmente. Per più postazioni servono configurazione di rete e controllo degli accessi adeguati; non esporre la porta 27017 a Internet.",
            tone: "warning",
          },
          {
            type: "link",
            label: "Installare MongoDB Community su Ubuntu",
            href: "https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-ubuntu/",
          },
          {
            type: "link",
            label: "Installare MongoDB Community su Debian",
            href: "https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-debian/",
          },
          {
            type: "link",
            label: "Matrice ufficiale di supporto MongoDB Community",
            href: "https://www.mongodb.com/docs/community-platform-support/",
          },
        ],
      },
      {
        heading: "5. Primo avvio e configurazione",
        blocks: [
          {
            type: "paragraph",
            text: "Avvia LabGale. Se il database non risponde, il gestionale mostra «Configurazione iniziale». Per MongoDB locale, configura l'URI:",
          },
          {
            type: "code",
            label: "URI MongoDB locale",
            language: "bash",
            code: "mongodb://localhost:27017/",
          },
          {
            type: "paragraph",
            text: "Se il servizio risulta attivo ma LabGale non si connette, verifica che URI e porta siano corretti e controlla i log con journalctl -u mongod. Le credenziali vengono conservate nel portachiavi supportato dall'ambiente desktop Linux; se non è disponibile un servizio compatibile, consulta le note della release.",
          },
        ],
      },
      {
        heading: "6. Aggiornamento e problemi comuni",
        blocks: [
          {
            type: "list",
            items: [
              "Per aggiornare un'AppImage, scarica la nuova versione ufficiale, verifica il checksum se disponibile e sostituisci il file precedente.",
              "Per il tar.gz, estrai il nuovo pacchetto in una cartella e segui le istruzioni incluse; non cancellare i dati MongoDB durante l'aggiornamento.",
              "Se l'AppImage segnala FUSE mancante, installa la dipendenza FUSE 2 specifica della distribuzione.",
              "Se il pacchetto segnala una libreria di sistema mancante, verifica l'architettura e le note della release e installa la dipendenza dal repository della distribuzione.",
              "Se MongoDB non è attivo, verifica systemctl status mongod --no-pager e, se necessario, sudo systemctl start mongod.",
              "Se la connessione fallisce, verifica mongosh, l'URI locale e gli eventuali log di mongod.",
            ],
          },
        ],
      },
    ],
  },
];
