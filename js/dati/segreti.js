/* ==========================================================================
   SEGRETI — gli easter egg. Ognuno regala una moneta (massimo 3).
   Le monete trovate compaiono in alto a sinistra nella Home e restano
   ricordate nel browser del visitatore (localStorage).

   Campi di un segreto:
     id          nome breve senza spazi (serve per ricordare la moneta)
     pagina      file della pagina segreta, es. "unicorno.html"
                 null = segreto non ancora pronto (lo slot resta vuoto)
     titolo      il titolone arcobaleno
     motto       riga sotto il titolo
     testo       paragrafi del messaggio
     come        come ci si arriva (lo vede solo chi l'ha già trovato)
     colori      quattro colori della festa (sfondo che gira)
     sprite      personaggi che volano in giro (nomi di icone pixel o immagini)
     musica      { file: "assets/audio/x.mp3", seme, volume }
                 file null = musichetta di festa 8 bit generata dal sito

   Accesso:
     unicorno    solo scrivendo l'indirizzo: .../unicorno.html
     arcobaleno  cliccando 9 volte di fila la mascotte funghetto nel footer
   ========================================================================== */
window.SITO = window.SITO || {};

SITO.segreti = {
  massimo: 3,
  mascotte: { clic: 9, pagina: "arcobaleno.html" },  // clic di fila sulla mascotte

  lista: [
    {
      id: "unicorno",
      pagina: "unicorno.html",
      titolo: "UNICORNO COSMICO",
      motto: "Hai scritto l'indirizzo giusto. O sbagliato, dipende dai punti di vista.",
      testo: [
        "Questa pagina non ha bottoni che portano qui: ci sei arrivato a mano, come nel 1999.",
        "L'unicorno ti ringrazia con una moneta d'oro. Non si spende, ma brilla.",
      ],
      come: "Scrivendo /unicorno.html nella barra degli indirizzi.",
      colori: ["#ff3fa4", "#c9b8ff", "#3fe0f0", "#ffb8dc"],
      sprite: ["unicorno", "fungoBlu", "arcobaleno", "stella", "unicorno", "fungo", "cuore", "fiore"],
      musica: { file: null, seme: "unicorno-cosmico", volume: 0.45 },
    },
    {
      id: "arcobaleno",
      pagina: "arcobaleno.html",
      titolo: "FESTA ARCOBALENO",
      motto: "Nove clic sul funghetto. Lui ha detto BLIP nove volte. Ora si balla.",
      testo: [
        "La mascotte era stanca di dire sempre BLIP: l'hai svegliata e adesso non la ferma più nessuno.",
        "Prendi la moneta e unisciti al trenino dei funghetti.",
      ],
      come: "Cliccando 9 volte di fila sul funghetto in fondo alla pagina.",
      colori: ["#ff7a3d", "#ffd23f", "#b6e84a", "#3fe0f0"],
      sprite: ["arcobaleno", "fungo", "funghetto", "unicorno", "fungoMini", "stella", "arcobaleno", "occhio"],
      musica: { file: null, seme: "festa-arcobaleno", volume: 0.45 },
    },
    {
      id: "terzo",
      pagina: null,            // in arrivo
      titolo: "???",
    },
  ],
};
