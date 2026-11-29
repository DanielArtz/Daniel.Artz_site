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
      tipo: "progetto",
      data: "2026-11-29",
      stato: "in costruzione",
      colore: "#2bb3a8",
      copertina: null,
      riassunto: "Un angolo di internet fatto a mano, senza framework.",
      tecnologie: ["HTML", "CSS", "JavaScript"],
      testo: [
        "Il sito che stai guardando: stile retroweb anni 90, funghi psichedelici e pixel art disegnata come griglie di caratteri.",
        "Niente framework né build: file statici che funzionano anche aprendoli con un doppio clic.",
      ],
      immagini: [
        { file: null, didascalia: "La Home, la scrivania" },
        { file: null, didascalia: "La pagina Musica con i vinili" },
      ],
      link: [
        { nome: "Codice", url: "#" },
      ],
      documentazione: [
        {
          titolo: "Struttura",
          testo: "I contenuti stanno in js/dati/, uno per sezione. Le pagine li leggono e si costruiscono da sole.",
          codice: "js/dati/config.js     testi generali, email, social\njs/dati/sport.js      discipline e post\njs/dati/arte.js       gallerie e opere\njs/dati/musica.js     brani\njs/dati/sviluppo.js   questi progetti",
        },
        {
          titolo: "Aggiungere un progetto",
          testo: "Copia un blocco in js/dati/sviluppo.js, cambia id e testi: la cartuccia compare da sola.",
          codice: "{ id: \"nuovo\", titolo: \"Nuovo progetto\", colore: \"#ff3fa4\", ... }",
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
