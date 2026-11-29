/* ==========================================================================
   SEZIONE GENERICA — modello pronto per una sezione NUOVA (oggi non usato:
   le 4 sezioni hanno ognuna la sua pagina). Mostra un elenco semplice.
   Per usarlo: crea pagina.html come sviluppo.html con <body data-pagina="ID">,
   carica questo script al posto di quello della sezione e aggiungi in
   js/contenuti.js una funzione che legga i dati della nuova sezione.
   ========================================================================== */
(function () {
  const { esc, finestra, attrLink } = SITO.ui;

  function monta() {
    const id = document.body.dataset.pagina;
    const s = SITO.ui.sezione(id);
    const main = document.getElementById("sezione");
    if (!s) {
      main.innerHTML = `<div class="contenitore"><p>Sezione "${esc(id)}" non trovata in js/dati/sezioni.js.</p></div>`;
      SITO.ui.monta();
      return;
    }

    document.title = `${s.titolo} — ${SITO.config.nome}`;

    const elementi = SITO.contenuti.ordina(SITO.contenuti.perSezione(id)).map((e) => `
        <li class="voce">
          <span class="etichetta">${esc(e.tipo)}</span>
          <strong>${e.url ? `<a href="${esc(e.url)}"${attrLink(e.url)}>${esc(e.titolo)}</a>` : esc(e.titolo)}</strong>
          <span class="voce__data">${SITO.ui.data(e.data)}</span>
          <p>${esc(e.testo)}</p>
        </li>`).join("");

    main.innerHTML = `
      ${SITO.ui.heroSezione(s)}
      <section class="fascia fascia--crema carta-funghi">
        <div class="contenitore">
          ${finestra({
            titolo: `${s.id}/ — lavori in corso`,
            colore: s.colore,
            corpo: `
              <p class="sezione-avviso">${SITO.icona("cestino", 3)} Questa cartella è ancora in allestimento. ${esc(s.descrizione)}</p>
              <ul class="lista-voci">${elementi || "<li>Ancora vuota.</li>"}</ul>
              <a class="bottone bottone--notte" href="index.html">← Torna alla scrivania</a>`,
          })}
        </div>
      </section>`;
    SITO.ui.monta();
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
