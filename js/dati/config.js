/* ==========================================================================
   CONFIG — testi e link generali del sito.
   Modifica qui nome, frasi, email, social e link: il sito si aggiorna da solo.
   ========================================================================== */
window.SITO = window.SITO || {};

SITO.config = {
  nome: "Daniel.Artz",               // nel logo appare in maiuscolo (solo grafica)
  sottonome: "RICERCA ARTISTICA",    // seconda riga del logo
  logo: "assets/logo/logo-48.png?v=2",  // logo pixel (gatto e onda; cambia ?v=N se rifai il file); null = pianetino pixel
  annoInizio: 2026,

  hero: {
    titolo: ["FATTO", "E BASTA"],
    tagline: ["Salti, 10010110, colori e rumore.", "Pochi algoritmi, tante vibes."],
    nota: ["Vibecodato a mano su internet.", "Ispirato da un passato mai vissuto."],
    badge: ["Ottimizzato per", "800×600 e monster"],
  },

  saluto: {
    titolo: "CIAO!",
    testo: "Questo è il mio angolo di internet: niente feed infinito, solo cose che faccio davvero, o faccio davvero finta di fare.",
    badge: [
      { icona: "casa",    testo: "Fatto in casa" },
      { icona: "fiore",   testo: "Pace & pixel" },
      { icona: "cuore",   testo: "0% corporate" },
      { icona: "pianeta", testo: "Online dal 2026" },
    ],
  },

  /* Email divisa in pezzi: il sito la ricompone solo nel browser, così i bot
     che leggono il codice cercando "qualcosa@dominio" non la trovano.
     Pezzi: [nome, dominio, estensione] → nome@dominio.estensione */
  email: ["daniel.artz", "proton", "me"],

  social: [                         // altri profili: copia la riga; "icona" = nome di un'icona pixel
    { nome: "Instagram", utente: "@daniel_2004pk", url: "https://www.instagram.com/daniel_2004pk/", icona: "instagram" },
    { nome: "GitHub",    utente: "DanielArtz",     url: "https://github.com/DanielArtz", icona: "github" },
  ],

  coolLinks: [                      // link amici / siti preferiti / webring
    { nome: "Vvvvv",       url: "#", icona: "stella" },
    { nome: "Old Web",     url: "#", icona: "pianeta" },
    { nome: "Ascii Art",   url: "#", icona: "smiley" },
    { nome: "Pixel Zine",  url: "#", icona: "fiore" },
    { nome: "Funghi Club", url: "#", icona: "fungoMini" },
    { nome: "Webring",     url: "#", icona: "freccia" },
    { nome: "Free Kong",   url: "https://freekong.org/", icona: "gorilla" },
  ],
  webring: { testo: "Entra nel webring", url: "#" },

  /* Musica di sottofondo della Home (parte al primo clic: i browser non
     permettono l'avvio automatico). file null = loop 8 bit generato dal sito;
     per usare un tuo brano: file: "assets/audio/home.mp3" */
  audio: {
    home: { file: null, volume: 0.35 },
  },

  /* Decorazioni psichedeliche. Ogni "sprite" può essere il nome di un'icona pixel
     (vedi js/pixel-icone.js) oppure il percorso di un'immagine vera,
     es. "assets/img/psiche/fungo-danzante.gif". */
  decorazioni: {
    prato: [                         // funghi sul fondo dell'hero (sprite, scala)
      { sprite: "fungoBlu",  scala: 3 },
      { sprite: "fungoMini", scala: 3 },
      { sprite: "fungo",     scala: 3 },
      { sprite: "fiore",     scala: 3 },
      { sprite: "fungoMini", scala: 4 },
      { sprite: "funghetto", scala: 3 },
      { sprite: "fungoBlu",  scala: 4 },
      { sprite: "fungoMini", scala: 2 },
      { sprite: "fiore",     scala: 2 },
      { sprite: "fungo",     scala: 2 },
    ],
    passeggiata: true,               // il funghetto che cammina sopra il footer
    trip: {
      etichetta: "Modalità trip",
      accesa: "Trip acceso. Non guidare macchinari pesanti.",
      spenta: "Bentornato sulla terra.",
    },
  },

  footer: {
    contattiTitolo: "Facciamo qualcosa di strano",
    contattiTesto: "Idee, collaborazioni, inviti a correre o a suonare. Rispondo (quasi sempre).",
    socialTitolo: "Mi trovi su",
    guestbookTitolo: "Guestbook",
    guestbookTesto: "Lascia un segno, come nel 2003.",
    mascotteFumetto: "BLIP!",
    mascotteGrazie: ["Grazie della", "visita"],
    fondo: "Nessun cookie è stato maltrattato",
  },
};
