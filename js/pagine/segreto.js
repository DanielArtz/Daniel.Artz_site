/* ==========================================================================
   SEGRETO — pagina di un easter egg (unicorno.html, arcobaleno.html, ...).
   <body data-segreto="ID"> sceglie quale segreto mostrare da js/dati/segreti.js.
   Appena si arriva: moneta assegnata. Il bottone FESTA fa partire la musica
   e un'esplosione di coriandoli.
   ========================================================================== */
(function () {
  const { esc, finestra } = SITO.ui;
  const rnd = Math.random;
  const fra = (a, b) => (a + rnd() * (b - a)).toFixed(1);

  function monta() {
    const main = document.getElementById("sezione");
    const id = document.body.dataset.segreto;
    const s = ((SITO.segreti || {}).lista || []).find((x) => x.id === id);
    if (!s || !s.pagina) {
      main.innerHTML = `<div class="contenitore"><p>Segreto "${esc(id || "")}" non trovato in js/dati/segreti.js.</p></div>`;
      SITO.ui.monta();
      return;
    }

    const nuova = SITO.monete.trova(s.id);
    const prese = SITO.monete.trovate().length;
    const massimo = SITO.segreti.massimo;
    document.title = `${s.titolo} — ${SITO.config.nome}`;

    const colori = s.colori || ["#ff3fa4", "#ffd23f", "#b6e84a", "#3fe0f0"];
    colori.forEach((c, i) => document.body.style.setProperty(`--festa-${i + 1}`, c));
    const tavolozza = [...colori, "#ffd23f", "#fff4dc", "#b6e84a", "#ff7a3d", "#5b3fa8"];
    const sprite = s.sprite && s.sprite.length ? s.sprite : ["fungo", "unicorno", "arcobaleno"];

    const volanti = Array.from({ length: 22 }, (_, i) => `
      <span class="volante volante--${i % 4}" style="left:${fra(0, 94)}%;top:${fra(2, 88)}%;animation-duration:${fra(6, 14)}s;animation-delay:-${fra(0, 10)}s">
        ${SITO.sprite(sprite[i % sprite.length], 2 + (i % 3))}
      </span>`).join("");

    const coriandoli = Array.from({ length: 70 }, (_, i) =>
      `<i style="left:${fra(0, 100)}%;background:${tavolozza[i % tavolozza.length]};animation-duration:${fra(3, 7)}s;animation-delay:-${fra(0, 7)}s;--deriva:${Math.round(rnd() * 120 - 60)}px"></i>`).join("");

    // ogni parola resta intera (va a capo solo tra una parola e l'altra), ogni lettera balla
    let n = 0;
    const lettere = s.titolo.split(" ").map((parola) =>
      `<span class="parola">${[...parola].map((ch) => `<span style="--i:${n++}">${esc(ch)}</span>`).join("")}</span>`).join(" ");

    const trenino = Array.from({ length: 8 }, (_, i) => `
      <span class="trenino__omino" style="--i:${i}">
        ${SITO.sprite("funghetto", 3, "fotogramma-a")}${SITO.sprite("funghetto2", 3, "fotogramma-b")}
      </span>`).join("");

    const corpo = `
      <div class="festa__moneta${nuova ? " festa__moneta--nuova" : ""}">${SITO.icona("moneta", 8, "Moneta d'oro")}</div>
      <p class="festa__conto">${nuova ? "+1 MONETA!" : "Questa moneta è già tua"} <span>${prese}/${massimo}</span></p>
      ${(s.testo || []).map((t) => `<p>${esc(t)}</p>`).join("")}
      <div class="festa__azioni">
        <button type="button" class="bottone bottone--pieno" data-festa>▶ FESTA!</button>
        <a class="bottone bottone--notte" href="index.html">← Torna alla scrivania</a>
      </div>`;

    main.innerHTML = `
      <section class="festa" aria-labelledby="festa-titolo">
        <div class="festa__vortice" aria-hidden="true"></div>
        <div class="festa__scacchi" aria-hidden="true"></div>
        <div class="festa__coriandoli" aria-hidden="true">${coriandoli}</div>
        <div class="festa__volanti" aria-hidden="true">${volanti}</div>
        <div class="festa__palco">
          <p class="festa__trovato">✦ SEGRETO TROVATO ✦</p>
          <h1 class="festa__titolo" id="festa-titolo" aria-label="${esc(s.titolo)}"><span aria-hidden="true">${lettere}</span></h1>
          ${s.motto ? `<p class="festa__motto">${esc(s.motto)}</p>` : ""}
          ${finestra({ titolo: "MONETA.EXE", colore: "magenta", classe: "festa__finestra", tag: "div", corpo })}
        </div>
        <div class="trenino" aria-hidden="true">${trenino}</div>
      </section>`;

    SITO.ui.monta();

    const m = s.musica || {};
    const audio = SITO.audio.sottofondo({
      chiave: `segreto-${s.id}`, seme: m.seme || s.id, stile: "festa",
      file: m.file, volume: m.volume ?? 0.45, secondi: 32,
    });

    if (nuova) {
      SITO.ui.toast(`+1 moneta! Ne hai ${prese} su ${massimo}`);
      [880, 1175, 1760].forEach((f, i) => SITO.audio.bip(f, 0.1, i * 0.08));
    }

    const festa = main.querySelector(".festa");
    const bottone = main.querySelector("[data-festa]");
    bottone.addEventListener("click", () => {
      festa.classList.add("festa--accesa");
      bottone.textContent = "✦ ANCORA!";
      esplodi(festa, tavolozza);
      // la musica parte come dall'altoparlante, così la scelta resta ricordata
      if (audio.paused) {
        const speaker = document.querySelector(".header__speaker");
        if (speaker) speaker.click(); else audio.play().catch(() => {});
      }
    });
  }

  /* Raffica di coriandoli dal centro dello schermo */
  function esplodi(festa, tavolozza) {
    const scoppio = document.createElement("div");
    scoppio.className = "festa__scoppio";
    scoppio.setAttribute("aria-hidden", "true");
    scoppio.innerHTML = Array.from({ length: 48 }, (_, i) => {
      const angolo = (i / 48) * Math.PI * 2 + rnd() * 0.3;
      const raggio = 140 + rnd() * 260;
      return `<i style="--dx:${Math.round(Math.cos(angolo) * raggio)}px;--dy:${Math.round(Math.sin(angolo) * raggio)}px;background:${tavolozza[i % tavolozza.length]};animation-delay:${(rnd() * 0.12).toFixed(2)}s"></i>`;
    }).join("");
    festa.appendChild(scoppio);
    setTimeout(() => scoppio.remove(), 1600);
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
