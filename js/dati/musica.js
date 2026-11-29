/* ==========================================================================
   MUSICA — i brani, ognuno disegnato come un vinile pixel.
   Clic sul vinile = play/pausa. Afferrarlo e trascinarlo = avanti/indietro.

   Campi di un brano:
     id         nome breve senza spazi (serve per i link: musica.html#brano-ID)
     titolo, artista
     data       "AAAA-MM-GG" (ordina e alimenta "In evidenza" in Home)
     file       es. "assets/audio/spore.mp3"
                null = il sito genera una demo 8 bit al volo (segnaposto)
     copertina  es. "assets/img/musica/spore.jpg": viene stampata sull'etichetta
                del vinile, pixelata. null = etichetta a colori
     colore     colore dell'etichetta          colore2  colore dell'anello interno
     note       testo breve sotto il vinile
     evidenza   true = compare in "In evidenza" nella Home
   ========================================================================== */
window.SITO = window.SITO || {};

SITO.musica = {
  intro: "Ogni vinile è un brano. Cliccalo per farlo girare. Afferralo e giralo come un disco vero: in senso orario va avanti, in senso antiorario torna indietro.",

  impostazioni: {
    giriAlMinuto: 33,          // velocità del vinile mentre suona
    secondiPerGiro: 6,         // quanti secondi di brano scorre un giro completo trascinando
    trascinamento: "rotazione",// "rotazione" = si gira come un disco vero
                               // "verticale" = giù avanti, su indietro, ovunque lo afferri
    suonoScratch: true,        // fruscio mentre trascini all'indietro
    continuaAlSuccessivo: true // finito un brano parte il vinile dopo
  },

  brani: [
    { id: "spore", titolo: "Spore al tramonto", artista: "Daniel.Artz", data: "2026-11-20", file: null, copertina: null, colore: "#ff3fa4", colore2: "#ffd23f", note: "Demo 8 bit generata dal sito.", evidenza: true },
    { id: "neon", titolo: "Neon nel bosco", artista: "Daniel.Artz", data: "2026-10-02", file: null, copertina: null, colore: "#2bb3a8", colore2: "#fff4dc", note: "Demo 8 bit generata dal sito.", evidenza: false },
    { id: "lumaca", titolo: "Lumaca cosmica", artista: "Daniel.Artz", data: "2026-08-14", file: null, copertina: null, colore: "#b6e84a", colore2: "#5b3fa8", note: "Demo 8 bit generata dal sito.", evidenza: false },
    { id: "zuccheri", titolo: "Zuccheri lenti", artista: "Daniel.Artz", data: "2026-06-30", file: null, copertina: null, colore: "#ff7a3d", colore2: "#3fe0f0", note: "Demo 8 bit generata dal sito.", evidenza: false },
    { id: "lilla", titolo: "Pioggia lilla", artista: "Daniel.Artz", data: "2026-05-11", file: null, copertina: null, colore: "#c9b8ff", colore2: "#ff3fa4", note: "Demo 8 bit generata dal sito.", evidenza: false },
    { id: "radici", titolo: "Radici in loop", artista: "Daniel.Artz", data: "2026-03-03", file: null, copertina: null, colore: "#ffd23f", colore2: "#1b1340", note: "Demo 8 bit generata dal sito.", evidenza: false },
  ],
};
