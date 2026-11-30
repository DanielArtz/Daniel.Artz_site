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
     video      es. "assets/video/sport/parkour/salto.mp4" (al posto dell'immagine)
                la copertina è lo stesso nome in .jpg; per un'altra: poster: "..."
     didascalia testo sotto l'immagine o il video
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
        // video e testi dai post Instagram di @daniel_2004pk (hashtag tolti)
        { data: "2023-02-25", titolo: "Grazie, riflessi", testo: "Dedico questo video ai miei riflessi e li ringrazio di avermi salvato la faccia 💕", video: "assets/video/sport/parkour/2023-02-25-riflessi.mp4", evidenza: true },
        { data: "2023-02-09", titolo: "Recap 2022", testo: "Piccolo recap 2022. Tanta voglia di migliorare, e di migliorare tanto. Sono contento dei miei progressi ma penso che non sarò mai soddisfatto, si punta sempre più in alto. Grazie @impolitenuclearsovieticat.106 per aver editato il video dato che io non sono buono e non ne ho voglia.", video: "assets/video/sport/parkour/2023-02-09-recap-2022.mp4" },
        { data: "2022-09-18", titolo: "Il manpower", testo: "Io nell'altro video non ho mai detto di non averlo fatto. Ma nonostante tutta la preparazione la battaglia psicologica è stata lunga (come si vede dal sole che va via) e difficile. Ammetto che senza @aleksandr_greeen non ero neanche riuscito a mettermi sul muretto. E anche la parte mentale è importantissima, bisogna avere la coscienza di non saltare finché non si è pronti: io il manpower non l'ho fatto mentre saltavo, appena inclinate le spalle lo avevo già fatto da 10 secondi buoni. Il manpower l'ho fatto nella mezz'ora prima dello stacco, dopo aver affrontato tutte le emozioni buone e cattive ed aver fatto chiarezza nella mia mente.", video: "assets/video/sport/parkour/2022-09-18-manpower.mp4" },
        { data: "2022-09-17", titolo: "Di nuovo in palestra", testo: "Madò, era una vita che non andavo in una palestra.", video: "assets/video/sport/parkour/2022-09-17-palestra.mp4" },
        { data: "2022-06-13", titolo: "Un po' di roba", testo: "Dai, toccava buttare fuori un po' di roba.", video: "assets/video/sport/parkour/2022-06-13-roba.mp4" },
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
        { data: "2023-02-13", titolo: "Two slav boys and Stinki", testo: "Giornata fantastica, grazie a @aleksandr_greeen che oltre ad aver organizzato la giornata ha anche editato il video: è uscito proprio come lo volevo 🥹", video: "assets/video/sport/cliffjumping/2023-02-13-two-slav-boys.mp4" },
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
