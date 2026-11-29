/* ==========================================================================
   ARTE (comune) — pezzi usati sia da arte.html sia da galleria.html:
   colori delle cornici e segnaposto psichedelici per le opere senza immagine.
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const { esc } = SITO.ui;
  const PASTELLI = ["lilla", "rosa", "menta", "sole", "pesca", "cielo"];
  const TINTE = ["#ff7a3d", "#ffd23f", "#ff3fa4", "#2bb3a8", "#b6e84a", "#c9b8ff", "#3fe0f0", "#5b3fa8", "#1b1340", "#fff4dc"];
  const SPRITE = ["fungo", "fungoBlu", "occhio", "fiore", "funghetto", "smiley", "stella", "fungoMini"];

  /* Colore della cornice: quello dell'opera, poi quello della galleria, poi a rotazione */
  function colore(galleria, opera, indice) {
    return opera.colore || galleria.colore || PASTELLI[indice % PASTELLI.length];
  }

  /* Sfondo psichedelico diverso per ogni opera (sempre uguale per la stessa opera) */
  function sfondoFinto(seme) {
    const r = SITO.audio.casuale(seme);
    const c = () => TINTE[Math.floor(r() * TINTE.length)];
    const [a, b, d] = [c(), c(), c()];
    const ang = Math.floor(r() * 360);
    switch (Math.floor(r() * 4)) {
      case 0: return `repeating-conic-gradient(from ${ang}deg at 50% 55%, ${a} 0 12deg, ${b} 12deg 24deg, ${d} 24deg 36deg)`;
      case 1: return `repeating-radial-gradient(circle at ${20 + Math.floor(r() * 60)}% ${20 + Math.floor(r() * 60)}%, ${a} 0 14px, ${b} 14px 28px, ${d} 28px 42px)`;
      case 2: return `repeating-linear-gradient(${ang}deg, ${a} 0 18px, ${b} 18px 36px, ${d} 36px 54px)`;
      default: return `conic-gradient(${a} 25%, ${b} 0 50%, ${a} 0 75%, ${b} 0) 0 0 / 48px 48px, ${d}`;
    }
  }

  /* Contenuto di una cornice: immagine vera oppure segnaposto */
  function media(opera, seme, scala = 5) {
    if (opera.immagine) {
      return `<img src="${esc(opera.immagine)}" alt="${esc(opera.titolo)}" loading="lazy" draggable="false">`;
    }
    const r = SITO.audio.casuale("sprite-" + seme);
    const sprite = SPRITE[Math.floor(r() * SPRITE.length)];
    return `
      <div class="opera-finta" style="aspect-ratio:${esc(opera.formato || "4/3")};background:${sfondoFinto(seme)}">
        <span class="opera-finta__sprite">${SITO.sprite(sprite, scala)}</span>
        <span class="opera-finta__testo">OPERA IN ARRIVO</span>
      </div>`;
  }

  SITO.arteComune = { colore, media, PASTELLI };
})();
