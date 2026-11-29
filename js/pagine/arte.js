/* ==========================================================================
   ARTE — l'ingresso: una "porta" per ogni galleria virtuale.
   Clic su una porta → galleria.html?g=ID
   Gallerie e opere: js/dati/arte.js
   ========================================================================== */
(function () {
  const { esc, finestra } = SITO.ui;
  const A = SITO.arte || { gallerie: [] };

  /* Immagine che rappresenta la galleria: copertina o collage delle prime opere */
  function anteprima(g) {
    if (g.copertina) {
      return `<div class="porta__copertina"><img src="${esc(g.copertina)}" alt="" loading="lazy"></div>`;
    }
    const prime = g.opere.slice(0, 3).map((o, i) => `
      <div class="porta__quadro porta__quadro--${i + 1} finestra finestra--${SITO.arteComune.colore(g, o, i)}">
        <div class="finestra__barra"><span class="finestra__titolo">${esc(o.titolo)}</span></div>
        <div class="finestra__corpo">${SITO.arteComune.media(o, `${g.id}-${o.id}`, 3)}</div>
      </div>`).join("");
    return `<div class="porta__collage sfondo-griglia" aria-hidden="true">${prime}</div>`;
  }

  function porta(g, i) {
    const colore = g.colore || SITO.arteComune.PASTELLI[i % SITO.arteComune.PASTELLI.length];
    return `
      <a class="porta" href="galleria.html?g=${encodeURIComponent(g.id)}">
        ${finestra({
          titolo: `galleria_${String(i + 1).padStart(2, "0")}.exe`,
          colore,
          tag: "div",
          corpo: `
            ${anteprima(g)}
            <h3 class="porta__titolo">${esc(g.titolo)}</h3>
            <p class="porta__descrizione">${esc(g.descrizione || "")}</p>
            <p class="porta__meta"><span>${g.opere.length} ${g.opere.length === 1 ? "opera" : "opere"}</span><span class="porta__entra">Entra →</span></p>`,
        })}
      </a>`;
  }

  function monta() {
    const s = SITO.ui.sezione("arte");
    const main = document.getElementById("sezione");
    document.title = `${s.titolo} — ${SITO.config.nome}`;
    main.innerHTML = `
      ${SITO.ui.heroSezione(s, `<p class="sezione-intro">${esc(A.intro || "")}</p>`)}
      <section class="fascia fascia--crema carta-funghi" aria-label="Gallerie">
        <div class="contenitore">
          <div class="intestazione-fascia">
            <h2>LE GALLERIE</h2>
            <p>Scegli una porta. Dentro si esplora trascinando.</p>
          </div>
          <div class="porte">${A.gallerie.map(porta).join("") || "<p>Nessuna galleria ancora. Pareti bianche.</p>"}</div>
        </div>
      </section>`;
    SITO.ui.monta();
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
