/* ==========================================================================
   PIXEL ICONE — icone pixel art disegnate come griglie di caratteri.
   Ogni carattere è un pixel; il colore si legge nella mappa COLORI.
   Per creare una nuova icona: aggiungi una voce in ICONE con righe della
   stessa lunghezza, poi usala con SITO.icona("nome", scala).
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const COLORI = {
    k: "#1b1340", // notte (contorni)
    d: "#2a1f5c", // notte-2
    p: "#5b3fa8", // viola
    o: "#ff7a3d", // arancio
    y: "#ffd23f", // sole
    c: "#fff4dc", // crema
    l: "#c9b8ff", // lilla
    t: "#2bb3a8", // teal
    g: "#b6e84a", // verde acido
    m: "#ff3fa4", // magenta
    b: "#3fe0f0", // cyan
    w: "#ffffff", // bianco
    r: "#e8413a", // rosso
    n: "#8a5a3b", // marrone
    s: "#9a93b5", // grigio
    e: "#e0a47a", // pelle / muso
  };

  const ICONE = {
    smiley: [
      ".....kkkkkk.....",
      "...kkyyyyyykk...",
      "..kyyyyyyyyyyk..",
      ".kyyyyyyyyyyyyk.",
      ".kyyykyyyykyyyk.",
      "kyyyykyyyykyyyyk",
      "kyyyykyyyykyyyyk",
      "kyyyyyyyyyyyyyyk",
      "kyyyyyyyyyyyyyyk",
      "kyykyyyyyyyykyyk",
      "kyyykyyyyyykyyyk",
      ".kyyykkkkkkyyyk.",
      ".kyyyyyyyyyyyyk.",
      "..kyyyyyyyyyyk..",
      "...kkyyyyyykk...",
      ".....kkkkkk.....",
    ],
    trofeo: [
      "................",
      "..kkkkkkkkkkkk..",
      "kkkyywyyyyyyykkk",
      "k.kyywyyyyyyyk.k",
      "k.kyywyyyyyyyk.k",
      ".kkyywyyyyyyykk.",
      "...kyyyyyyyyk...",
      "....kyyyyyyk....",
      ".....kyyyyk.....",
      "......kyyk......",
      "......kyyk......",
      ".....kkyykk.....",
      "....koooooook...",
      "....kcccccck....",
      "...kkkkkkkkkk...",
      "................",
    ],
    terminale: [
      "kkkkkkkkkkkkkkkk",
      "kllllllllllllllk",
      "kllllllllmlylglk",
      "kkkkkkkkkkkkkkkk",
      "kddddddddddddddk",
      "kdgddddddddddddk",
      "kddgdddddddddddk",
      "kdddgddddddddddk",
      "kddgdddddddddddk",
      "kdgddggggggddddk",
      "kddddddddddddddk",
      "kdbbbbbddddddddk",
      "kddddddddddddddk",
      "kkkkkkkkkkkkkkkk",
      "....kkkkkkkk....",
      "..kkkkkkkkkkkk..",
    ],
    tavolozza: [
      "....kkkkkkk.....",
      "..kkcccccccckk..",
      ".kccmmccccyyck..",
      "kcccmmccccyyccck",
      "kcccccccccccccck",
      "kcggccccccccbbck",
      "kcggccck..kcbbck",
      "kcccccck..kcccck",
      "kccooccckkccccck",
      ".kcoocccccccccck",
      ".kcccccccccccck.",
      "..kccccccccckk..",
      "...kkccccckk....",
      ".....kkkkk......",
      "................",
      "................",
    ],
    cassetta: [
      "................",
      "kkkkkkkkkkkkkkkk",
      "kooooooooooooook",
      "koccccccccccccok",
      "kocmmmmmmmmmmcok",
      "koccccccccccccok",
      "kocckkkkkkkkccok",
      "kocckwkddkwkccok",
      "kocckkkkkkkkccok",
      "koccccccccccccok",
      "kooooooooooooook",
      "kooookkkkkkooook",
      "kookddddddddkook",
      "kkkkkkkkkkkkkkkk",
      "................",
      "................",
    ],
    casa: [
      ".....kk.....",
      "....kook....",
      "...kooook...",
      "..kooooook..",
      ".kooooooook.",
      "kkkkkkkkkkkk",
      ".kcccccccck.",
      ".kcbbccnnck.",
      ".kcbbccnnck.",
      ".kcccccnnck.",
      ".kcccccnnck.",
      ".kkkkkkkkkk.",
    ],
    fiore: [
      "....kkkk....",
      "...kmmmmk...",
      ".kkkmmmmkkk.",
      "kmmmkkkkmmmk",
      "kmmmkyykmmmk",
      "kmmmkyykmmmk",
      "kmmmkkkkmmmk",
      ".kkkmmmmkkk.",
      "...kmmmmk...",
      "....kkkk....",
      ".....gg.....",
      ".gggggggggg.",
    ],
    cuore: [
      "............",
      ".kkk....kkk.",
      "kmmmk..kmmmk",
      "kmwmmkkmmmmk",
      "kmwmmmmmmmmk",
      "kmmmmmmmmmmk",
      ".kmmmmmmmmk.",
      "..kmmmmmmk..",
      "...kmmmmk...",
      "....kmmk....",
      ".....kk.....",
      "............",
    ],
    pianeta: [
      "....kkkkkk....",
      "..kkttttttkk..",
      ".kttwtttttttk.",
      ".ktwttttttttk.",
      "oooooooooooooo",
      ".kttttttttttk.",
      ".kttttttttttk.",
      "..kkttttttkk..",
      "....kkkkkk....",
    ],
    stella: [
      "....y....",
      "....y....",
      "...yyy...",
      "..yyyyy..",
      "yyyyyyyyy",
      "..yyyyy..",
      "...yyy...",
      "....y....",
      "....y....",
    ],
    freccia: [
      ".....k......",
      ".....kk.....",
      "kkkkkkyk....",
      "kyyyyyyyk...",
      "kyyyyyyyyk..",
      "kyyyyyyyk...",
      "kkkkkkyk....",
      ".....kk.....",
      ".....k......",
    ],
    busta: [
      "kkkkkkkkkkkkkk",
      "kkcccccccccckk",
      "kckcccccccckck",
      "kcckcccccckcck",
      "kccckcccckccck",
      "kcccckcckcccck",
      "kccccckkccccck",
      "kcccccccccccck",
      "kcccccccccccck",
      "kkkkkkkkkkkkkk",
    ],
    cestino: [
      "....kkkk....",
      "kkkkkkkkkkkk",
      "kssssssssssk",
      "kkkkkkkkkkkk",
      ".kcckcckcck.",
      ".kcckcckcck.",
      ".kcckcckcck.",
      ".kcckcckcck.",
      ".kcckcckcck.",
      ".kcckcckcck.",
      ".kkkkkkkkkk.",
    ],
    fungo: [
      "................",
      ".....kkkkkk.....",
      "...kkrrrrrrkk...",
      "..krrccrrrrrrk..",
      ".krrrccrrrrccrk.",
      ".krrrrrrrrrccrk.",
      "krrccrrrrrrrrrrk",
      "krrccrrrrccrrrrk",
      "kkkkkkkkkkkkkkkk",
      "...kcccccccck...",
      "...kckcccckck...",
      "...kcccccccck...",
      "...kcckkkkcck...",
      "...kcccccccck...",
      "....kkkkkkkk....",
      "................",
    ],

    /* --- Funghi e creature psichedeliche --- */
    fungoMini: [
      "..kkkk..",
      ".krrcrk.",
      "krcrrrrk",
      "krrrrcrk",
      "kkkkkkkk",
      "..kcck..",
      "..kcck..",
      "..kkkk..",
    ],
    fungoBlu: [
      "....kkkk....",
      "..kkllllkk..",
      ".kllbllllpk.",
      ".kllllllbpk.",
      "kllbllllllpk",
      "kppppppppppk",
      ".kkkkcckkkk.",
      "....kcck....",
      "....kcck....",
      "...kccck....",
      "...kccck....",
      "...kcck.....",
      "....kcck....",
      "....kcck....",
      ".gggkcckggg.",
      "gggggggggggg",
    ],
    funghetto: [ // personaggio, fotogramma A (gambe aperte)
      "...kkkkkk...",
      ".kkrrccrrkk.",
      "krrrrccrrrrk",
      "krccrrrrrcck",
      "kkkkkkkkkkkk",
      ".kcccccccck.",
      ".kckcccckck.",
      ".kcccmmccck.",
      ".kcccccccck.",
      "..kkkkkkkk..",
      "..kk....kk..",
      ".kkk....kkk.",
    ],
    funghetto2: [ // personaggio, fotogramma B (gambe chiuse)
      "...kkkkkk...",
      ".kkrrccrrkk.",
      "krrrrccrrrrk",
      "krccrrrrrcck",
      "kkkkkkkkkkkk",
      ".kcccccccck.",
      ".kckcccckck.",
      ".kcccmmccck.",
      ".kcccccccck.",
      "..kkkkkkkk..",
      "....kkkk....",
      "...kkkkkk...",
    ],
    occhio: [
      "....kkkkkk....",
      "..kkcccccckk..",
      ".kcckmmmmkcck.",
      "kcckmmkkmmkcck",
      "kcckmkwkkmkcck",
      "kcckmmkkmmkcck",
      ".kcckmmmmkcck.",
      "..kkcccccckk..",
      "....kkkkkk....",
    ],

    /* --- Audio e controlli --- */
    altoparlante: [
      "......kk.......",
      ".....kck.......",
      "....kcck.....y.",
      "kkkkccck..y...y",
      "kcccccck...y..y",
      "kcccccck.y.y..y",
      "kcccccck.y.y..y",
      "kcccccck...y..y",
      "kkkkccck..y...y",
      "....kcck.....y.",
      ".....kck.......",
      "......kk.......",
    ],
    muto: [
      "......kk.......",
      ".....kck.......",
      "....kcck.......",
      "kkkkccck.r...r.",
      "kcccccck..r.r..",
      "kcccccck...r...",
      "kcccccck..r.r..",
      "kcccccck.r...r.",
      "kkkkccck.......",
      "....kcck.......",
      ".....kck.......",
      "......kk.......",
    ],
    play: [
      "kk........",
      "kykk......",
      "kyyykk....",
      "kyyyyykk..",
      "kyyyyyyykk",
      "kyyyyyyykk",
      "kyyyyykk..",
      "kyyykk....",
      "kykk......",
      "kk........",
    ],
    pausa: [
      "kkkk..kkkk",
      "kyyk..kyyk",
      "kyyk..kyyk",
      "kyyk..kyyk",
      "kyyk..kyyk",
      "kyyk..kyyk",
      "kyyk..kyyk",
      "kyyk..kyyk",
      "kyyk..kyyk",
      "kkkk..kkkk",
    ],

    /* --- Social --- */
    instagram: [
      "..kkkkkkkkkkkk..",
      ".kppppppppppppk.",
      "kppppppppppwwppk",
      "kmmmmmmmmmmwwmmk",
      "kmmmmmwwwwmmmmmk",
      "kmmmmwmmmmwmmmmk",
      "kmmmwmmmmmmwmmmk",
      "kooowoooooowoook",
      "kooowoooooowoook",
      "kooowoooooowoook",
      "koooowoooowooook",
      "kyyyyywwwwyyyyyk",
      "kyyyyyyyyyyyyyyk",
      "kyyyyyyyyyyyyyyk",
      ".kyyyyyyyyyyyyk.",
      "..kkkkkkkkkkkk..",
    ],
    github: [
      "..kkkkkkkkkkkk..",
      ".kcccccccccccck.",
      "kcccccccccccccck",
      "kccckcccccckccck",
      "kccckkcccckkccck",
      "kccckkkkkkkkccck",
      "kcckkkkkkkkkkcck",
      "kcckkckkkkckkcck",
      "kcckkkkkkkkkkcck",
      "kcckkkkkkkkkkcck",
      "kccckkkkkkkkccck",
      "kcccckkkkkkcccck",
      "kccccckkkkccccck",
      "kcccccccccccccck",
      ".kcccccccccccck.",
      "..kkkkkkkkkkkk..",
    ],

    /* --- Cool links e sport --- */
    gorilla: [ // scimmione generico per il link "Free Kong"
      "....kkkkkk....",
      "..kknnnnnnkk..",
      ".knnnnnnnnnnk.",
      "kknnkkkkkknnkk",
      "kenkeeeeeeknek",
      "kenkwkeekwknek",
      "knnkeeeeeeknnk",
      ".knkeekkeeknk.",
      ".kneeeeeeeenk.",
      ".knekkkkkkenk.",
      "..kneeeeeenk..",
      "...kkkkkkkk...",
    ],
    corridore: [ // parkour
      "........kkk.",
      ".......kccck",
      ".......kccck",
      "........kkk.",
      "....kkkmmk..",
      "...k..kmmmkk",
      "......kmmk..",
      "......kppk..",
      ".....kpkkpk.",
      "....kpk..kpk",
      "...kpk....kk",
      "..kkk.......",
    ],
    onda: [ // cliffjumping
      "........kkkk....",
      "......kkbbbbk...",
      ".....kbbbwwbbk..",
      "....kbbbk..kwbk.",
      "...kbbbk....kbk.",
      "..kbbbbk.....k..",
      ".kbbbbbbk.......",
      "kbbbbbbbbkk...kk",
      "kbbbbbbbbbbkkkbk",
      "kbbbbbbbbbbbbbbk",
      "kkkkkkkkkkkkkkkk",
    ],
    skate: [
      "..kkkkkkkkkkkk..",
      ".kmmmmmmmmmmmmk.",
      "kmmmmmmmmmmmmmmk",
      ".kkkkkkkkkkkkkk.",
      "...kk......kk...",
      "..kyyk....kyyk..",
      "..kyyk....kyyk..",
      "...kk......kk...",
    ],
    manubrio: [
      ".kkk........kkk.",
      "kpsk........kpsk",
      "kppkkkkkkkkkkppk",
      "kppksssssssskppk",
      "kppkkkkkkkkkkppk",
      "kppk........kppk",
      ".kkk........kkk.",
    ],
    scarpa: [
      "..kkkkk.........",
      "..kcccck........",
      "..kcmcck........",
      "..kcmcckkkk.....",
      "..kccccccccckk..",
      ".kcmmmmcccccccck",
      "kcccccccccccccck",
      "kooooooooooooook",
      "kkkkkkkkkkkkkkkk",
    ],

    /* --- Easter egg --- */
    moneta: [ // moneta d'oro con fungo inciso
      "...kkkkkk...",
      ".kkyyyyyykk.",
      ".kwwyyyyyyk.",
      "kwwyyooooyyk",
      "kwyyooooooyk",
      "kyyoocooocyk",
      "kyyoooooooyk",
      "kyyyyocoyyok",
      "kyyyyocoyyok",
      ".kyyyyyyyok.",
      "..kkooookk..",
      "...kkkkkk...",
    ],
    unicorno: [ // testa di unicorno con criniera arcobaleno
      "...........y....",
      "..........yy....",
      ".........yyk....",
      "......kkkkkmk...",
      ".....kwwwwwmmk..",
      "....kwwwwwwmyyk.",
      "...kwwkwwwwwyyk.",
      "..kwwwwwwwwwbbk.",
      ".kwwwwwwwwwwbbk.",
      "kwlwwwwwwwwwggk.",
      "kwwwwwkwwwwggk..",
      ".kkkkk.kwwwmmk..",
      ".......kwwwmmk..",
      ".......kwwwwyk..",
      "......kwwwwwk...",
      "......kkkkkkk...",
    ],
    arcobaleno: [ // arcobaleno con nuvolette
      "..................",
      ".....mmmmmmmm.....",
      "....mmoooooomm....",
      "..mmooyyyyyyoomm..",
      "..moyyggggggyyom..",
      ".moyygbbbbbbgyyom.",
      "mmoygbbppppbbgyomm",
      "moygbbp....pbbgyom",
      "wwygbp......pbgyww",
      "wwwgbp......pbgwww",
    ],

    /* --- Tessere per sfondi (la "x" prende il colore passato) --- */
    goccia: [
      "xxxxxxxxxxxxxxxxxxxxxxxx",
      "kkxxxkkkkkkkxxkkkkxxxxkk",
      ".kxxxk.....kxxk...kxxxxk",
      ".kxxxk......kk....kxxxxk",
      "..kxk.............kxxxxk",
      "...k...............kxxk.",
      "...................kxxk.",
      "....................kk..",
    ],
  };

  /* Costruisce l'SVG di un'icona.
     opzioni: scala (px per pixel), colori (sostituzioni, es. { x: "#ff7a3d" }),
              pad (pixel vuoti attorno, utile per le tessere di sfondo), classe, attr (attributi extra) */
  function svg(nome, { scala = 3, colori = {}, pad = 0, classe = "", attr = 'aria-hidden="true"' } = {}) {
    const righe = ICONE[nome];
    if (!righe) {
      console.warn(`[pixel-icone] icona "${nome}" non trovata`);
      return "";
    }
    const larghezza = Math.max(...righe.map((r) => r.length));
    if (righe.some((r) => r.length !== larghezza)) {
      console.warn(`[pixel-icone] "${nome}" ha righe di lunghezza diversa`);
    }
    const mappa = { ...COLORI, ...colori };
    let rett = "";
    righe.forEach((riga, y) => {
      let x = 0;
      while (x < riga.length) {
        const ch = riga[x];
        let fine = x + 1;
        while (fine < riga.length && riga[fine] === ch) fine++;
        if (mappa[ch]) {
          rett += `<rect x="${x + pad}" y="${y + pad}" width="${fine - x}" height="1" fill="${mappa[ch]}"/>`;
        }
        x = fine;
      }
    });
    const w = larghezza + pad * 2;
    const h = righe.length + pad * 2;
    return `<svg class="pixel-icona ${classe}" ${attr} width="${w * scala}" height="${h * scala}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${rett}</svg>`;
  }

  /* Icona da inserire nell'HTML */
  function icona(nome, scala = 3, etichetta = "") {
    const attr = etichetta ? `role="img" aria-label="${etichetta}"` : `aria-hidden="true"`;
    return svg(nome, { scala, attr });
  }

  /* Icona come url() per gli sfondi CSS */
  function iconaUrl(nome, opzioni = {}) {
    const codice = svg(nome, { scala: 1, ...opzioni, attr: "" });
    return `url("data:image/svg+xml,${encodeURIComponent(codice)}")`;
  }

  /* "Sprite": accetta sia il nome di un'icona pixel sia il percorso di un'immagine
     (es. "assets/img/psiche/fungo.gif"). Così puoi sostituire i personaggini con
     immagini vere senza toccare il codice. */
  function sprite(valore, scala = 3, classe = "") {
    if (/[./]/.test(valore)) {
      return `<img class="sprite-img ${classe}" src="${valore}" alt="" aria-hidden="true" style="height:${scala * 16}px">`;
    }
    return svg(valore, { scala, classe });
  }

  SITO.icona = icona;
  SITO.iconaUrl = iconaUrl;
  SITO.sprite = sprite;
  SITO.ICONE = ICONE;
})();
