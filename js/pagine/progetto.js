/* ==========================================================================
   PROGETTO — la cartuccia "caricata": progetto.html?p=ID
   Testo, immagini, link e documentazione da js/dati/sviluppo.js
   ========================================================================== */
(function () {
  const { esc, attrLink } = SITO.ui;
  const D = SITO.sviluppo || { progetti: [] };
  const C = SITO.sviluppoComune;
  const lista = (x) => (Array.isArray(x) ? x : x ? [x] : []);

  function immagine(im, i, reali) {
    const corpo = im.file
      ? `<button type="button" class="progetto__apri" data-lightbox="${reali.indexOf(im)}" aria-label="Ingrandisci: ${esc(im.didascalia || `immagine ${i + 1}`)}"><img src="${esc(im.file)}" alt="${esc(im.didascalia || "")}" loading="lazy"></button>`
      : `<div class="immagine-finta"><span>IMMAGINE ${i + 1} IN ARRIVO</span></div>`;
    return `<figure class="progetto__immagine">${corpo}${im.didascalia ? `<figcaption>${esc(im.didascalia)}</figcaption>` : ""}</figure>`;
  }

  function documento(d, i) {
    return `
      <article class="progetto__doc" id="doc-${i + 1}">
        <h3>### ${esc(d.titolo || `Nota ${i + 1}`)}</h3>
        ${lista(d.testo).map((t) => `<p>${esc(t)}</p>`).join("")}
        ${d.codice ? `<pre><code>${esc(d.codice)}</code></pre>` : ""}
      </article>`;
  }

  /* Immagine ingrandita al centro, con scorrimento: frecce, tastiera, swipe */
  function collegaLightbox(main, p, reali) {
    const box = main.querySelector(".lightbox");
    const media = box.querySelector(".lightbox__media");
    const titolo = box.querySelector(".finestra__titolo");
    const didascalia = box.querySelector(".lightbox__testo");
    let aperta = 0;

    function mostra(i) {
      const n = reali.length;
      aperta = (i + n) % n;
      const im = reali[aperta];
      titolo.textContent = `${p.titolo} (${aperta + 1}/${n})`;
      media.innerHTML = `<img src="${esc(im.file)}" alt="${esc(im.didascalia || "")}">`;
      didascalia.textContent = im.didascalia || "";
    }
    function apri(i) {
      mostra(i);
      box.hidden = false;
      document.body.style.overflow = "hidden";
      box.querySelector(".lightbox__chiudi").focus();
    }
    function chiudi() {
      box.hidden = true;
      document.body.style.overflow = "";
    }

    main.querySelectorAll("[data-lightbox]").forEach((b) =>
      b.addEventListener("click", () => apri(Number(b.dataset.lightbox))));
    box.querySelector(".lightbox__chiudi").addEventListener("click", chiudi);
    box.addEventListener("click", (e) => { if (e.target === box) chiudi(); });
    box.querySelector("[data-precedente]").addEventListener("click", () => mostra(aperta - 1));
    box.querySelector("[data-successiva]").addEventListener("click", () => mostra(aperta + 1));
    document.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      if (e.key === "Escape") chiudi();
      if (e.key === "ArrowLeft") mostra(aperta - 1);
      if (e.key === "ArrowRight") mostra(aperta + 1);
    });

    let x0 = null;
    media.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    media.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) mostra(aperta + (dx < 0 ? 1 : -1));
    });
  }

  function monta() {
    const main = document.getElementById("sezione");
    const id = new URLSearchParams(location.search).get("p");
    const p = D.progetti.find((x) => x.id === id);

    if (!p) {
      main.innerHTML = `
        <section class="terminale terminale--hero">
          <div class="contenitore">
            <p class="terminale__riga">C:\\SVILUPPO&gt; load ${esc(id || "")}</p>
            <h1 class="terminale__titolo">ERRORE 404</h1>
            <p class="terminale__riga">Cartuccia non trovata. Soffiaci dentro e riprova.</p>
            <a class="bottone-terminale" href="sviluppo.html">⏏ Torna alle cartucce</a>
          </div>
        </section>`;
      SITO.ui.monta();
      return;
    }

    document.title = `${p.titolo} — Sviluppo — ${SITO.config.nome}`;
    const testo = lista(p.testo), immagini = lista(p.immagini), link = lista(p.link).filter((l) => l.url);
    const docs = lista(p.documentazione);
    const reali = immagini.filter((im) => im.file);
    const indice = [
      testo.length && `<li><a href="#descrizione">Descrizione</a></li>`,
      immagini.length && `<li><a href="#immagini">Immagini</a></li>`,
      docs.length && `<li><a href="#documentazione">Documentazione</a><ol>${docs.map((d, i) => `<li><a href="#doc-${i + 1}">${esc(d.titolo || `Nota ${i + 1}`)}</a></li>`).join("")}</ol></li>`,
    ].filter(Boolean).join("");

    main.innerHTML = `
      <section class="terminale terminale--hero" aria-labelledby="titolo-progetto">
        <div class="contenitore">
          <pre class="terminale__log" data-avvio aria-hidden="true"></pre>
          <div class="progetto__testa">
            <div>
              <p class="terminale__riga">C:\\SVILUPPO\\${esc(p.id.toUpperCase())}.CRT</p>
              <h1 class="terminale__titolo progetto__titolo" id="titolo-progetto">${esc(p.titolo)}</h1>
              ${p.riassunto ? `<p class="progetto__riassunto">${esc(p.riassunto)}</p>` : ""}
              <dl class="progetto__dati">
                ${p.data ? `<dt>DATA</dt><dd>${SITO.ui.data(p.data)}</dd>` : ""}
                ${p.tipo ? `<dt>TIPO</dt><dd>${esc(p.tipo)}</dd>` : ""}
                ${p.stato ? `<dt>STATO</dt><dd>${esc(p.stato)}</dd>` : ""}
                ${lista(p.tecnologie).length ? `<dt>TECNOLOGIE</dt><dd>${lista(p.tecnologie).map((t) => `<span class="tag">[${esc(t)}]</span>`).join(" ")}</dd>` : ""}
              </dl>
              ${link.length ? `<div class="progetto__link">${link.map((l) => `<a class="bottone-terminale" href="${esc(l.url)}"${attrLink(l.url)}>&gt; ${esc(l.nome)}</a>`).join("")}</div>` : ""}
            </div>
            <figure class="progetto__copertina" style="--colore:${esc(p.colore || "#39ff6a")}">
              ${p.copertina ? `<img src="${esc(p.copertina)}" alt="Copertina di ${esc(p.titolo)}">` : `<canvas aria-hidden="true"></canvas>`}
            </figure>
          </div>
        </div>
      </section>
      <section class="terminale terminale--banco">
        <div class="contenitore progetto__corpo">
          ${indice ? `<nav class="progetto__indice" aria-label="Indice"><p>INDICE</p><ol>${indice}</ol></nav>` : ""}
          <div class="progetto__contenuto">
            ${testo.length ? `<section id="descrizione"><h2>## DESCRIZIONE</h2>${testo.map((t) => `<p>${esc(t)}</p>`).join("")}</section>` : ""}
            ${immagini.length ? `<section id="immagini"><h2>## IMMAGINI</h2><div class="progetto__immagini">${immagini.map((im, i) => immagine(im, i, reali)).join("")}</div></section>` : ""}
            ${docs.length ? `<section id="documentazione"><h2>## DOCUMENTAZIONE</h2>${docs.map(documento).join("")}</section>` : ""}
            <a class="bottone-terminale progetto__espelli" href="sviluppo.html">⏏ Espelli cartuccia</a>
          </div>
        </div>
      </section>
      ${reali.length ? `
      <div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Immagine ingrandita">
        <div class="finestra">
          <div class="finestra__barra">
            <span class="finestra__titolo"></span>
            <span class="finestra__controlli"><button type="button" class="lightbox__chiudi" aria-label="Chiudi">×</button></span>
          </div>
          <div class="finestra__corpo">
            <div class="lightbox__media"></div>
            <div class="lightbox__riga">
              <p class="lightbox__testo"></p>
              <span class="lightbox__frecce" ${reali.length < 2 ? "hidden" : ""}>
                <button type="button" class="bottone bottone--notte" data-precedente aria-label="Immagine precedente">←</button>
                <button type="button" class="bottone bottone--notte" data-successiva aria-label="Immagine successiva">→</button>
              </span>
            </div>
          </div>
        </div>
      </div>` : ""}`;

    if (reali.length) collegaLightbox(main, p, reali);

    const tela = main.querySelector(".progetto__copertina canvas");
    if (tela) C.etichetta(tela, p);

    // piccola sequenza di avvio, come una console che si accende
    const avvio = main.querySelector("[data-avvio]");
    const righe = [`> cartuccia ${p.id}.crt rilevata`, "> verifica... OK", `> avvio ${p.titolo.toLowerCase()}`];
    (async () => {
      for (const r of righe) {
        const riga = document.createElement("span");
        avvio.appendChild(riga);
        await C.scrivi(riga, r, 12);
        avvio.appendChild(document.createTextNode("\n"));
      }
    })();

    SITO.ui.monta();
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
