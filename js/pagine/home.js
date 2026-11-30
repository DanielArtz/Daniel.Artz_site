/* ==========================================================================
   HOME — costruisce la scrivania/dashboard leggendo config e sezioni.
   Non serve toccare questo file per cambiare testi: usa js/dati/.
   ========================================================================== */
(function () {
  const { esc, finestra, attrLink } = SITO.ui;
  const formattaData = SITO.ui.data;
  const cfg = SITO.config;
  const voci = (s) => SITO.contenuti.perSezione(s.id);

  /* Segnaposto o immagine vera */
  function immagine(el, sezione) {
    if (el.immagine) {
      return `<div class="segnaposto"><img src="${esc(el.immagine)}" alt="${esc(el.titolo)}" loading="lazy"></div>`;
    }
    return `<div class="segnaposto">${SITO.icona(sezione.icona, 4)}<span class="segnaposto__testo">IMMAGINE IN ARRIVO</span></div>`;
  }

  function hero() {
    const h = cfg.hero;
    const icone = SITO.sezioni.map((s) => `
      <a class="icona-desktop" href="${s.pagina}">
        ${SITO.icona(s.icona, 3)}
        <span class="icona-desktop__nome">${esc(s.id)}/</span>
      </a>`).join("");
    const totale = SITO.sezioni.reduce((n, s) => n + voci(s).length, 0);

    return `
      <div class="contenitore hero__griglia">
        <div>
          ${SITO.monete ? SITO.monete.hud() : ""}
          <h1 class="hero__titolo">${h.titolo.map((r) => `<span>${esc(r)}</span>`).join("")}</h1>
          <p class="hero__tagline">${h.tagline.map(esc).join("<br>")}</p>
          <div class="hero__azioni">
            <a class="bottone bottone--pieno" href="#anime">✦ Apri la scrivania</a>
            <a class="bottone bottone--arancio" href="#contatti">Scrivimi</a>
            ${SITO.psiche.bottoneTrip()}
          </div>
          <p class="hero__nota">${SITO.icona("pianeta", 3)}<span>${h.nota.map(esc).join("<br>")}</span></p>
        </div>

        <div class="scrivania">
          <div class="raggiera" aria-hidden="true"></div>
          <span class="decoro fluttua" style="left:-8%;top:-22%">${SITO.sprite("occhio", 4)}</span>
          <span class="decoro scintilla" style="left:6%;bottom:-18%">${SITO.sprite("stella", 3)}</span>
          <span class="decoro scintilla" style="right:4%;top:-14%;animation-delay:-1.3s">${SITO.sprite("stella", 2)}</span>
          ${finestra({
            titolo: "C:\\SCRIVANIA",
            tag: "div",
            corpo: `<div class="scrivania__icone">${icone}</div>`,
          })}
          <div class="scrivania__badge sticker sticker--storto">${h.badge.map(esc).join("<br>")}</div>
          <p class="sr-only">${SITO.sezioni.length} sezioni, ${totale} contenuti.</p>
        </div>

        <nav class="dock" aria-label="Scorciatoie">
          <a href="index.html">${SITO.icona("casa", 3)}Home</a>
          <a href="#evidenza">${SITO.icona("stella", 4)}Novità</a>
          <a href="#evidenza">${SITO.icona("cestino", 3)}Cestino</a>
          <a href="#contatti">${SITO.icona("busta", 3)}Posta</a>
        </nav>
      </div>
      <div class="prato" aria-hidden="true">${prato()}</div>`;
  }

  function prato() {
    const lista = (cfg.decorazioni && cfg.decorazioni.prato) || [];
    return lista.map((p) => SITO.sprite(p.sprite, p.scala || 3)).join("");
  }

  function saluto() {
    const s = cfg.saluto;
    const badge = s.badge.map((b) => `<li>${SITO.icona(b.icona, 3)}${esc(b.testo)}</li>`).join("");
    return `
      <div class="contenitore saluto__riga">
        <div class="saluto__ciao">${SITO.icona("smiley", 3)}<h2>${esc(s.titolo)}</h2></div>
        <p class="saluto__testo">${esc(s.testo)}</p>
        <ul class="saluto__badge">${badge}</ul>
      </div>`;
  }

  function anime() {
    const finestre = SITO.sezioni.map((s) => {
      const ultimo = SITO.contenuti.ordina(voci(s))[0];
      const corpoUltimo = ultimo
        ? `<p class="anima__ultimo"><strong>Ultimo: ${esc(ultimo.tipo)}</strong>${esc(ultimo.titolo)} · ${formattaData(ultimo.data)}</p>`
        : `<p class="anima__ultimo"><strong>Ultimo</strong>Ancora niente. Pazienza.</p>`;
      return finestra({
        titolo: s.titolo,
        colore: s.colore,
        classe: "anima",
        tag: "article",
        controlli: false,
        corpo: `
          ${s.ospite ? `<span class="anima__ospite" aria-hidden="true">${SITO.sprite(s.ospite, 3)}</span>` : ""}
          <div class="anima__icona">${SITO.icona(s.icona, 5)}</div>
          <p class="anima__motto">${esc(s.motto)}</p>
          <p class="anima__descrizione">${esc(s.descrizione)}</p>
          ${corpoUltimo}
          <a class="bottone bottone--notte" href="${s.pagina}">Apri →</a>`,
      });
    }).join("");
    return `
      <div class="contenitore">
        <div class="intestazione-fascia">
          <h2>LE 4 CARTELLE</h2>
          <p>Scegli un'anima. Sono tutte un po' disordinate.</p>
        </div>
        <div class="anime">${finestre}</div>
      </div>`;
  }

  function evidenza() {
    const elementi = SITO.sezioni
      .flatMap((s) => voci(s).filter((e) => e.evidenza).map((e) => ({ e, s })))
      .sort((a, b) => (b.e.data || "").localeCompare(a.e.data || ""))
      .slice(0, 3);

    const card = elementi.length
      ? elementi.map(({ e, s }) => {
          const href = e.url || s.pagina;
          return `
            <a class="card" href="${esc(href)}">
              ${immagine(e, s)}
              <span class="card__titolo">${esc(e.titolo)}</span>
              <span class="card__meta">${esc(s.titolo)} · ${esc(e.tipo)} · ${formattaData(e.data)}</span>
            </a>`;
        }).join("")
      : `<p>Niente in evidenza. Il vuoto è anche un'estetica.</p>`;

    const links = cfg.coolLinks.map((l) =>
      `<li><a href="${esc(l.url)}"${attrLink(l.url)}>${SITO.icona(l.icona, 2)}${esc(l.nome)}</a></li>`).join("");

    return `
      <div class="contenitore evidenza__griglia">
        ${finestra({ titolo: "In evidenza", corpo: `<div class="evidenza__card">${card}</div>` })}
        <aside>
          ${finestra({
            titolo: "Cool links",
            colore: "",
            classe: "cool-links finestra--scura",
            tag: "div",
            controlli: false,
            corpo: `<ul class="lista-link">${links}</ul>`,
          })}
          <a class="bottone bottone--sole webring-bottone" href="${esc(cfg.webring.url)}">${SITO.icona("freccia", 2)}${esc(cfg.webring.testo)}</a>
        </aside>
      </div>`;
  }

  function monta() {
    document.getElementById("hero").innerHTML = hero();
    document.getElementById("saluto").innerHTML = saluto();
    document.getElementById("anime").innerHTML = anime();
    document.getElementById("evidenza").innerHTML = evidenza();
    document.title = `${cfg.nome} — scrivania`;
    SITO.ui.monta(); // header, footer e decorazioni dopo il contenuto
    const musica = (cfg.audio && cfg.audio.home) || {};
    SITO.audio.sottofondo({ chiave: "home", seme: "home-8bit", stile: "chip", file: musica.file, volume: musica.volume });
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
