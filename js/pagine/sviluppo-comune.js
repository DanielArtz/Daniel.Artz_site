/* ==========================================================================
   SVILUPPO (comune) — usato da sviluppo.html e progetto.html.
   - etichetta(canvas, progetto): disegna la copertina in pixel su un canvas
     piccolo (48×32). Se il progetto ha una copertina, la rimpicciolisce lì:
     ingrandita con image-rendering: pixelated diventa pixel art da sola.
     Senza copertina disegna un paesaggio pixel nel colore del progetto.
   - scrivi(el, testo): effetto "macchina da scrivere" del terminale
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const LARGO = 48, ALTO = 32;
  const lento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function paesaggio(ctx, p) {
    const r = SITO.audio.casuale("etichetta-" + p.id);
    const colore = p.colore || "#39ff6a";
    ctx.fillStyle = "#050a06";
    ctx.fillRect(0, 0, LARGO, ALTO);
    const orizzonte = 20, sx = 14 + Math.floor(r() * 20), raggio = 7 + Math.floor(r() * 4);
    for (let y = 0; y < ALTO; y++) {
      for (let x = 0; x < LARGO; x++) {
        let c = null;
        if (y < orizzonte) {
          if (r() < 0.025) c = "#c9b8ff";                                   // stelle
          const d = Math.hypot(x + 0.5 - sx, y + 0.5 - orizzonte);
          if (d < raggio && !(y > orizzonte - raggio / 2 && y % 3 === 0)) c = colore; // sole a righe
        } else {
          c = "#120a24";
          if ([orizzonte, orizzonte + 2, orizzonte + 5, orizzonte + 9].includes(y)) c = "#39ff6a";
          for (let k = -6; k <= 6; k++) {
            if (Math.round(sx + k * (y - orizzonte + 1) * 0.9) === x) c = "#39ff6a"; // griglia in prospettiva
          }
        }
        if (c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); }
      }
    }
  }

  function etichetta(canvas, p) {
    canvas.width = LARGO;
    canvas.height = ALTO;
    const ctx = canvas.getContext("2d");
    paesaggio(ctx, p);
    if (!p.copertina) return;
    const img = new Image();
    img.onload = () => {
      // "copri": riempie tutto il riquadro tagliando i bordi in eccesso
      const s = Math.max(LARGO / img.width, ALTO / img.height);
      const w = img.width * s, h = img.height * s;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, (LARGO - w) / 2, (ALTO - h) / 2, w, h);
    };
    img.src = p.copertina;
  }

  /* Scrive il testo una lettera alla volta; restituisce una Promise */
  function scrivi(el, testo, msPerLettera = 18) {
    return new Promise((fatto) => {
      if (lento || !el) { if (el) el.textContent = testo; fatto(); return; }
      clearInterval(el._scrivi);
      let i = 0;
      el.textContent = "";
      el._scrivi = setInterval(() => {
        el.textContent = testo.slice(0, ++i);
        if (i >= testo.length) { clearInterval(el._scrivi); fatto(); }
      }, msPerLettera);
    });
  }

  SITO.sviluppoComune = { etichetta, scrivi };
})();
