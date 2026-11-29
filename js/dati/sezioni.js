/* ==========================================================================
   SEZIONI — le 4 anime del sito (solo le "carte d'identità").
   I contenuti veri di ogni sezione stanno nel suo file:
     js/dati/sport.js     discipline, post e brani di ogni sport
     js/dati/sviluppo.js  progetti
     js/dati/arte.js      gallerie e opere
     js/dati/musica.js    brani (i vinili)
   La Home legge da lì l'ultimo contenuto e quelli "in evidenza".

   "ospite" è il personaggino seduto sulla finestra della sezione in Home:
   nome di un'icona pixel oppure percorso di un'immagine.
   ========================================================================== */
window.SITO = window.SITO || {};

SITO.sezioni = [
  {
    id: "sport",
    titolo: "Sport",
    pagina: "sport.html",
    colore: "arancio",
    icona: "trofeo",
    ospite: "funghetto",
    motto: "Sudore in 8 bit.",
    descrizione: "Allenamenti, gare, traguardi e diari di fatica. Anche quelli andati male.",
  },
  {
    id: "sviluppo",
    titolo: "Sviluppo",
    pagina: "sviluppo.html",
    colore: "teal",
    icona: "terminale",
    ospite: "fungoMini",
    motto: "Codice che funziona (di solito).",
    descrizione: "Progetti, tool, esperimenti e note sparse. Repo in ordine sparso.",
  },
  {
    id: "arte",
    titolo: "Arte",
    pagina: "arte.html",
    colore: "magenta",
    icona: "tavolozza",
    ospite: "occhio",
    motto: "Pixel, pennelli, pasticci.",
    descrizione: "Illustrazioni, opere e processi creativi, compresi gli scarabocchi.",
  },
  {
    id: "musica",
    titolo: "Musica",
    pagina: "musica.html",
    colore: "acido",
    icona: "cassetta",
    ospite: "fungoBlu",
    motto: "Rumore organizzato.",
    descrizione: "Brani, demo, progetti sonori e set da ascoltare a volume discutibile.",
  },
];
