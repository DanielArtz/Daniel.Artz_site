/* ==========================================================================
   SPORT — una pagina sola che scorre in verticale, divisa per disciplina.
   Ogni disciplina ha i suoi colori, il suo brano e i suoi post (testo e
   immagini uno dopo l'altro, come un diario).

   Campi di una disciplina:
     id        nome breve senza spazi (link: sport.html#sport-ID)
     nome, motto
     icona     nome di un'icona pixel (vedi js/pixel-icone.js)
     colori    fondo, testo, accento (colore dei dettagli), ombra (ombra delle foto)
     brano     { titolo, file }  file null = demo 8 bit generata dal sito
     post      lista dei post (vedi sotto)

   Campi di un post (tutti facoltativi tranne data):
     data       "AAAA-MM-GG"
     titolo, testo
     immagine   es. "assets/img/sport/salti/primo.jpg"
     didascalia testo sotto l'immagine
     formato    proporzioni del segnaposto se manca l'immagine, es. "4/3"
     evidenza   true = compare in "In evidenza" nella Home
   ========================================================================== */
window.SITO = window.SITO || {};

SITO.sport = {
  intro: "Un diario che scorre. Ogni sport ha i suoi colori e la sua colonna sonora: premi play e scendi.",
  cambioBranoAutomatico: true,   // se la musica suona e scorri su un altro sport, cambia brano da sola

  discipline: [
    {
      id: "parkour",
      nome: "Parkour",
      motto: "Muri, ringhiere e gravità negoziabile.",
      icona: "corridore",
      // grigio chiaro (cemento) con dettagli viola, così non è tetro
      colori: { fondo: "#d9d5e2", testo: "#1b1340", accento: "#7b5fd6", ombra: "#5b3fa8" },
      brano: { titolo: "Muri e ringhiere", file: null },
      post: [
        { data: "2026-11-01", titolo: "Primo log", testo: "Segnaposto: racconta qui una sessione, un salto chiuso finalmente o una caduta memorabile.", immagine: null, didascalia: "Foto in arrivo", formato: "4/3", evidenza: true },
        { data: "2026-10-18", titolo: "", testo: "Un post può essere solo testo, come questo. Niente cornici, niente card: scorre e basta.", immagine: null },
        { data: "2026-10-03", titolo: "Spot nuovo", testo: "", immagine: null, didascalia: "Oppure solo un'immagine con didascalia", formato: "3/4" },
      ],
    },
    {
      id: "cliffjumping",
      nome: "Cliffjumping",
      motto: "Tre, due, uno... splash.",
      icona: "onda",
      colori: { fondo: "#2a63c4", testo: "#fff4dc", accento: "#ffd23f", ombra: "#1b1340" },
      brano: { titolo: "Caduta libera", file: null },
      post: [
        { data: "2026-08-12", titolo: "Scogliera nuova", testo: "Segnaposto: altezza, posto, acqua fredda o caldissima, chi c'era.", immagine: null, didascalia: "Dall'alto", formato: "3/4" },
        { data: "2026-07-30", titolo: "Nota a margine", testo: "Controllare sempre la profondità prima. Sempre.", immagine: null },
      ],
    },
    {
      id: "skate",
      nome: "Skate",
      motto: "Ollie, lividi e asfalto caldo.",
      icona: "skate",
      colori: { fondo: "#c8f08c", testo: "#1b1340", accento: "#ff3fa4", ombra: "#1b1340" },
      brano: { titolo: "Ollie a 8 bit", file: null },
      post: [
        { data: "2026-07-07", titolo: "Tavola nuova", testo: "Segnaposto: trick, spot, setup della tavola.", immagine: null, didascalia: "", formato: "16/9" },
        { data: "2026-06-21", titolo: "", testo: "Il kickflip arriva quando smetti di pensarci. Forse.", immagine: null },
        { data: "2026-06-02", titolo: "Primo giorno", testo: "Ricordo per sempre la prima discesa.", immagine: null, didascalia: "Foto ricordo", formato: "4/5" },
      ],
    },
  ],
};
