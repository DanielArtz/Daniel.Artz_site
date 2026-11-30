/* ==========================================================================
   SVILUPPO — i progetti, mostrati come cartucce pixel.
   sviluppo.html: le cartucce sparse; trascinandole (o cliccandole) nella
   console a sinistra si apre progetto.html?p=ID con tutti i dettagli.

   Campi di un progetto:
     id             nome breve senza spazi (finisce nel link: progetto.html?p=ID)
     titolo, tipo   es. "progetto", "tool", "esperimento", "gioco"
     data           "AAAA-MM-GG"
     stato          testo libero, es. "online", "in corso", "in pausa"
     colore         colore dell'etichetta della cartuccia
     copertina      es. "assets/img/sviluppo/sito.png": sulla cartuccia diventa
                    pixelata in automatico. null = paesaggio pixel generato
     riassunto      una frase (cartuccia, Home, intestazione del progetto)
     tecnologie     lista, es. ["HTML", "CSS", "JavaScript"]
     testo          lista di paragrafi della descrizione
     immagini       lista di { file: "assets/img/...", didascalia: "..." }
                    file null = segnaposto
     link           lista di { nome: "Codice", url: "https://..." }
     documentazione lista di { titolo, testo, codice }  (codice facoltativo)
     evidenza       true = compare in "In evidenza" nella Home
   ========================================================================== */
window.SITO = window.SITO || {};

SITO.sviluppo = {
  intro: "Ogni cartuccia è un progetto. Trascinala nella console (o cliccala) per caricarlo.",

  progetti: [
    {
      id: "questo-sito",
      titolo: "Questo sito",
      tipo: "sito",
      data: "2026-11-30",
      stato: "online",
      colore: "#2bb3a8",
      copertina: "assets/img/sito/home.jpg",
      riassunto: "Daniel.Artz, il mio sito personale: retroweb anni 90, pixel art e funghi, vibecodato senza framework.",
      tecnologie: ["HTML", "CSS", "JavaScript", "Canvas", "Web Audio", "GitHub Pages"],
      testo: [
        "Il sito che stai guardando. Stile retroweb 90s/Y2K con fasce colorate, finestre da vecchio sistema operativo e icone pixel, più un livello psichedelico: prato di funghi, colature tra le fasce, un funghetto che passeggia sopra il footer e la modalità trip.",
        "Niente framework né build: HTML, CSS e JavaScript statici, con script normali invece di moduli, così funziona anche aprendo index.html con un doppio clic. Tutto vive in un unico oggetto, window.SITO.",
        "Quattro sezioni, ognuna con un'interfaccia sua. Musica: vinili pixel su canvas 48×48, ridisegnati a ogni fotogramma, che si scratchano trascinandoli. Arte: gallerie come stanze da esplorare trascinando, con le opere in finestre pastello. Sport: un diario verticale dove colori e colonna sonora cambiano con la disciplina. Sviluppo: un terminale verde su nero dove i progetti sono cartucce da infilare nella console, come questa.",
        "Finché mancano foto e brani veri, il sito genera da solo i segnaposto: immagini psichedeliche e brani demo 8 bit composti al volo nel browser.",
      ],
      immagini: [
        { file: "assets/img/sito/home.jpg", didascalia: "La Home, la scrivania" },
        { file: "assets/img/sito/sport.jpg", didascalia: "Sport: un diario che salta" },
        { file: "assets/img/sito/sviluppo.jpg", didascalia: "Sviluppo: il terminale delle cartucce" },
        { file: "assets/img/sito/arte.jpg", didascalia: "Una galleria d'arte da esplorare" },
        { file: "assets/img/sito/musica.jpg", didascalia: "La pagina Musica con i vinili" },
      ],
      link: [
        { nome: "Codice su GitHub", url: "https://github.com/DanielArtz/Daniel.Artz_site" },
        { nome: "Sito online", url: "https://danielartz.github.io/Daniel.Artz_site/" },
      ],
      documentazione: [
        {
          titolo: "Struttura",
          testo: "I contenuti stanno in js/dati/, un file per sezione. Le pagine li leggono e si costruiscono da sole; il resto è il motore.",
          codice: "js/dati/           contenuti: config, sezioni, sport, arte, musica, sviluppo\njs/pagine/         una pagina per sezione + galleria e progetto\njs/componenti.js   header, footer, finestre, toast\njs/pixel-icone.js  icone pixel come griglie di caratteri\njs/audio.js        brani demo 8 bit, sottofondo, scratch\njs/psiche.js       funghi e modalità trip\ncss/base.css       colori e font",
        },
        {
          titolo: "Icone pixel",
          testo: "Ogni icona è un disegno fatto di lettere: una lettera è un pixel di un colore della palette. Diventa un SVG nitido a qualsiasi scala.",
          codice: "github: [\n  \"..kkkkkkkkkkkk..\",\n  \".kcccccccccccck.\",\n  ...\n]\nSITO.icona(\"github\", 3)",
        },
        {
          titolo: "Audio",
          testo: "Un solo audio alla volta. Il sottofondo parte al primo clic (i browser vietano l'avvio automatico) e l'altoparlante ricorda la scelta. Senza mp3, un generatore compone brani 8 bit da un \"seme\".",
        },
        {
          titolo: "Pubblicazione",
          testo: "Ospitato gratis su GitHub Pages: ogni modifica è un commit sul branch main e va online da sola in un paio di minuti. I file CSS e JS hanno un numero di versione (?v=N) che cambia a ogni aggiornamento, così il browser non mostra la versione vecchia.",
          codice: "git commit -m \"...\"\ngit push   → danielartz.github.io/Daniel.Artz_site",
        },
      ],
      evidenza: true,
    },
    {
      id: "ym-classifier",
      titolo: "YM Classifier",
      tipo: "estensione",
      data: "2026-11-29",
      stato: "v1.0.0",
      colore: "#7b5fd6",
      copertina: "assets/img/sviluppo/ym-classifier/copertina.jpg",
      riassunto: "Estensione Chrome che classifica i brani di YouTube Music per lingua e mood e li mette da sola nelle playlist giuste.",
      tecnologie: ["JavaScript", "Chrome Extension MV3", "YouTube Data API v3", "OAuth 2.0", "chrome.storage"],
      testo: [
        "Mentre ascolti music.youtube.com, per ogni brano nuovo compare un piccolo pannello che non interrompe la musica: scegli la lingua e uno o più mood (personalizzabili).",
        "L'estensione crea, se mancano, le playlist private corrispondenti sul tuo account YouTube e ci aggiunge il brano, evitando i duplicati. Un brano in italiano, energico e nostalgico finisce in tre playlist con un clic.",
        "Se sei offline o la quota dell'API è finita, le operazioni restano in coda e vengono ritentate da sole, anche con il browser in pausa.",
        "Niente server: i dati restano nel browser o vanno direttamente a Google. Nessuna analisi, nessuna pubblicità, e si cancella tutto con un clic.",
      ],
      immagini: [
        { file: "assets/img/sviluppo/ym-classifier/promo.jpg", didascalia: "YM Classifier: lingua e mood, playlist in automatico" },
        { file: "assets/img/sviluppo/ym-classifier/questionario.jpg", didascalia: "Il pannello su YouTube Music mentre suona un brano" },
        { file: "assets/img/sviluppo/ym-classifier/configurazione.jpg", didascalia: "La pagina Configurazione: account, coda e categorie" },
      ],
      link: [
        { nome: "Codice su GitHub", url: "https://github.com/DanielArtz/ym-classifier" },
        { nome: "Pagina del progetto", url: "https://danielartz.github.io/ym-classifier/" },
        { nome: "Informativa privacy", url: "https://danielartz.github.io/ym-classifier/privacy.html" },
      ],
      documentazione: [
        {
          titolo: "Come funziona",
          testo: "Un content script legge solo il brano in riproduzione (ID, titolo, artista) e mostra il questionario. Il service worker parla con YouTube Data API v3 e gestisce la coda dei tentativi con chrome.alarms.",
          codice: "manifest.json             Manifest V3\nbackground/service-worker  API, coda, nuovi tentativi\ncontent/content.js        pannello su music.youtube.com\nscripts/track-detector.js rileva il brano\nscripts/youtube-api.js    playlist e inserimenti\nscripts/storage.js        classificazioni e impostazioni\noptions/                  pagina Configurazione",
        },
        {
          titolo: "Installazione (sviluppo)",
          testo: "Serve un progetto Google Cloud gratuito con YouTube Data API v3 abilitata e un Client ID OAuth personale: l'estensione non contiene credenziali.",
          codice: "1. chrome://extensions → Modalità sviluppatore\n2. Carica estensione non pacchettizzata → cartella del progetto\n3. Configurazione → copia l'URI di reindirizzamento\n4. Google Cloud: Client OAuth \"Applicazione Web\" con quell'URI\n5. Incolla il Client ID → Collega account Google",
        },
        {
          titolo: "Permessi",
          testo: "storage per classificazioni, categorie e coda; identity per l'accesso OAuth a Google; alarms per ritentare le operazioni fallite; accesso a googleapis.com per le playlist. Sulla pagina di YouTube Music non viene letto nient'altro.",
        },
        {
          titolo: "Limiti",
          testo: "La quota gratuita dell'API è di 10.000 unità al giorno, circa 190 inserimenti in playlist. I brani caricati dagli utenti o non indicizzati dall'API non si possono aggiungere. Prossimo passo: esportare e importare i dati in JSON.",
        },
      ],
      evidenza: true,
    },
    {
      id: "chiptune",
      titolo: "Chiptune al volo",
      tipo: "tool",
      data: "2026-11-28",
      stato: "funziona",
      colore: "#ff3fa4",
      copertina: null,
      riassunto: "Generatore di musica 8 bit nel browser, usato come segnaposto dei brani.",
      tecnologie: ["JavaScript", "Web Audio", "WAV"],
      testo: [
        "Compone brani 8 bit partendo da un \"seme\": stesso seme, stessa canzone. Onde quadre, triangolari e rumore, come le vecchie console.",
        "Genera un file WAV in memoria, quindi si può mandare avanti e indietro come un audio vero.",
      ],
      immagini: [{ file: null, didascalia: "Forma d'onda" }],
      link: [],
      documentazione: [
        {
          titolo: "Uso",
          testo: "Restituisce l'indirizzo di un brano demo da dare a un elemento audio.",
          codice: "const url = SITO.audio.demo(\"il-mio-seme\", { stile: \"chip\", secondi: 40 });\nnew Audio(url).play();",
        },
        { titolo: "Stili", testo: "chip, sport, vinile, ambient: cambiano velocità, scala, batteria ed eco." },
      ],
      evidenza: false,
    },
    {
      id: "vinili",
      titolo: "Vinili pixel",
      tipo: "esperimento",
      data: "2026-11-27",
      stato: "online",
      colore: "#ffd23f",
      copertina: null,
      riassunto: "Dischi disegnati pixel per pixel che girano e si scratchano.",
      tecnologie: ["Canvas", "JavaScript"],
      testo: [
        "Ogni vinile è ridisegnato a 48×48 pixel a ogni fotogramma: ruotando resta pixel art vera invece di un'immagine sfocata.",
      ],
      immagini: [],
      link: [{ nome: "Provali", url: "musica.html" }],
      documentazione: [
        { titolo: "Comandi", testo: "Clic per play/pausa. Trascina in senso orario per andare avanti, antiorario per tornare indietro. Frecce: ±5 secondi." },
      ],
      evidenza: false,
    },
  ],
};
