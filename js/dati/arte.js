/* ==========================================================================
   ARTE — gallerie virtuali e opere.
   arte.html mostra le gallerie; cliccandone una si apre galleria.html?g=ID,
   una stanza esplorabile trascinando, con le opere sparse in finestre.

   Campi di una galleria:
     id          nome breve senza spazi (finisce nel link: galleria.html?g=ID)
     titolo, descrizione
     data        "AAAA-MM-GG"
     colore      colore delle finestre: "lilla" "rosa" "menta" "sole" "pesca" "cielo"
                 (null = un colore diverso per ogni opera)
     copertina   immagine della galleria in arte.html (null = collage delle prime opere)
     musica      sottofondo: { file: "assets/audio/x.mp3", volume: 0.4 }
                 file null = il sito genera un sottofondo ambient 8 bit
     evidenza    true = compare in "In evidenza" nella Home
     opere       lista delle opere (vedi sotto)

   Campi di un'opera:
     id          nome breve senza spazi (serve per spostarla via CSS, vedi
                 css/gallerie-posizioni.css)
     titolo, anno, tecnica
     immagine    es. "assets/img/arte/funghi/spora.jpg"  (null = segnaposto)
     formato     proporzioni del segnaposto, es. "4/5" "1/1" "16/9"
                 (con un'immagine vera si usano le sue proporzioni)
     colore      colore di questa finestra (facoltativo)
   ========================================================================== */
window.SITO = window.SITO || {};

SITO.arte = {
  intro: "Ogni porta è una galleria. Dentro, le opere sono appese dove capita: tieni premuto e trascina per esplorare.",

  gallerie: [
    {
      id: "funghi-cosmici",
      titolo: "Funghi cosmici",
      descrizione: "Spore, cappelli e allucinazioni gentili.",
      data: "2026-11-10",
      colore: null,
      copertina: null,
      musica: { file: null, volume: 0.4 },
      evidenza: true,
      opere: [
        { id: "spora-madre", titolo: "Spora madre", anno: 2026, tecnica: "pixel art", immagine: null, formato: "4/5" },
        { id: "cappello-viola", titolo: "Cappello viola", anno: 2026, tecnica: "acrilico", immagine: null, formato: "1/1" },
        { id: "bosco-interno", titolo: "Bosco interno", anno: 2026, tecnica: "digitale", immagine: null, formato: "16/9" },
        { id: "micelio", titolo: "Micelio", anno: 2025, tecnica: "china", immagine: null, formato: "3/4" },
        { id: "occhio-terzo", titolo: "Terzo occhio", anno: 2026, tecnica: "pixel art", immagine: null, formato: "1/1" },
        { id: "luna-lamellare", titolo: "Luna lamellare", anno: 2025, tecnica: "pastelli", immagine: null, formato: "4/3" },
        { id: "festa-spore", titolo: "Festa delle spore", anno: 2026, tecnica: "collage", immagine: null, formato: "2/3" },
        { id: "fungo-pensante", titolo: "Fungo pensante", anno: 2026, tecnica: "digitale", immagine: null, formato: "5/4" },
      ],
    },
    {
      id: "notte-al-neon",
      titolo: "Notte al neon",
      descrizione: "Città finte, luci vere, colori sbagliati apposta.",
      data: "2026-09-05",
      colore: "cielo",
      copertina: null,
      musica: { file: null, volume: 0.4 },
      evidenza: false,
      opere: [
        { id: "insegna", titolo: "Insegna rotta", anno: 2026, tecnica: "digitale", immagine: null, formato: "16/9" },
        { id: "fermata", titolo: "Ultima fermata", anno: 2026, tecnica: "foto", immagine: null, formato: "3/4" },
        { id: "palazzi", titolo: "Palazzi che ballano", anno: 2025, tecnica: "pixel art", immagine: null, formato: "1/1" },
        { id: "pozzanghera", titolo: "Pozzanghera", anno: 2026, tecnica: "foto", immagine: null, formato: "4/5" },
        { id: "taxi", titolo: "Taxi magenta", anno: 2025, tecnica: "acrilico", immagine: null, formato: "4/3" },
      ],
    },
    {
      id: "scarabocchi",
      titolo: "Scarabocchi",
      descrizione: "Margini dei quaderni, bozze e cose nate per sbaglio.",
      data: "2026-07-21",
      colore: "sole",
      copertina: null,
      musica: { file: null, volume: 0.35 },
      evidenza: false,
      opere: [
        { id: "margine-1", titolo: "Margine #1", anno: 2024, tecnica: "biro", immagine: null, formato: "3/4" },
        { id: "omino", titolo: "Omino stanco", anno: 2025, tecnica: "matita", immagine: null, formato: "1/1" },
        { id: "spirale", titolo: "Spirale", anno: 2025, tecnica: "pennarello", immagine: null, formato: "4/5" },
        { id: "mappa", titolo: "Mappa inventata", anno: 2026, tecnica: "biro", immagine: null, formato: "16/9" },
      ],
    },
  ],
};
