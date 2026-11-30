/* ==========================================================================
   SPORT — diario verticale diviso per disciplina.
   Ogni disciplina ha i suoi colori (che sfumano nella successiva), i suoi post
   uno dopo l'altro e il suo brano. Se la musica suona e scorri su un altro
   sport, il brano cambia da solo (si può spegnere in js/dati/sport.js).
   ========================================================================== */
(function () {
  const { esc } = SITO.ui;
  const S = SITO.sport || { discipline: [] };
  const lettori = [];

  /* ---------- Post ---------- */
  function media(p, d) {
    if (p.video) {
      const poster = p.poster || p.video.replace(/\.mp4$/i, ".jpg");
      return `<video class="post__video" src="${esc(p.video)}" poster="${esc(poster)}" controls playsinline preload="none"
        aria-label="${esc(p.didascalia || p.titolo || "Video")}"></video>`;
    }
    if (p.immagine) return `<img src="${esc(p.immagine)}" alt="${esc(p.didascalia || p.titolo || "")}" loading="lazy">`;
    return `
      <div class="post__finta" style="aspect-ratio:${esc(p.formato || "4/3")}">
        ${SITO.icona(d.icona, 5)}
        <span>FOTO IN ARRIVO</span>
      </div>`;
  }

  function post(p, i, d) {
    const conMedia = !!(p.video || p.immagine || p.formato);
    const lato = i % 2 ? "dx" : "sx";
    const ruota = ((i % 3) - 1) * 1.6;
    return `
      <article class="post post--${lato} ${conMedia ? "post--media" : "post--solo-testo"}">
        ${conMedia ? `
          <figure class="post__media" style="--ruota:${ruota}deg">
            ${media(p, d)}
            ${p.didascalia ? `<figcaption>${esc(p.didascalia)}</figcaption>` : ""}
          </figure>` : ""}
        ${p.titolo || p.testo || !conMedia ? `
          <div class="post__testo">
            <time class="post__data" datetime="${esc(p.data || "")}">${SITO.ui.data(p.data)}</time>
            ${p.titolo ? `<h3 class="post__titolo">${esc(p.titolo)}</h3>` : ""}
            ${p.testo ? `<p>${esc(p.testo)}</p>` : ""}
          </div>` : ""}
      </article>`;
  }

  function disciplina(d, i, tutte) {
    const c = d.colori || {};
    const prima = i ? (tutte[i - 1].colori || {}).fondo : "#1b1340";
    const stile = `--fondo:${c.fondo || "#ff7a3d"};--testo:${c.testo || "#1b1340"};--accento:${c.accento || "#fff4dc"};--ombra:${c.ombra || "#1b1340"};--fondo-prima:${prima || "#1b1340"}`;
    const brano = d.brano || {};
    const posts = SITO.contenuti ? SITO.contenuti.ordina(d.post) : [...d.post].sort((a, b) => (b.data || "").localeCompare(a.data || ""));
    return `
      <section class="disciplina" id="sport-${esc(d.id)}" style="${stile}" data-indice="${i}" aria-labelledby="titolo-${esc(d.id)}">
        <div class="contenitore">
          <header class="disciplina__testa">
            <div class="disciplina__nome">
              ${SITO.icona(d.icona || "trofeo", 5)}
              <div>
                <h2 id="titolo-${esc(d.id)}">${esc(d.nome)}</h2>
                <p>${esc(d.motto || "")}</p>
              </div>
            </div>
            <div class="lettore disciplina__lettore">
              <button type="button" class="lettore__play" aria-pressed="false" aria-label="Riproduci ${esc(brano.titolo || d.nome)}">${SITO.icona("play", 2)}</button>
              <div class="lettore__info">
                <span class="lettore__titolo">♪ ${esc(brano.titolo || "Colonna sonora")}</span>
                <div class="lettore__barra" title="Clicca per saltare"><span></span></div>
                <span class="lettore__tempo">0:00 / --:--</span>
              </div>
            </div>
          </header>
          <div class="flusso">${posts.map((p, k) => post(p, k + i, d)).join("") || "<p>Nessun post ancora.</p>"}</div>
        </div>
      </section>`;
  }

  /* ---------- Lettori ---------- */
  function audioDi(l) {
    if (l.audio) return l.audio;
    const a = new Audio();
    a.loop = true;
    a.preload = "auto";
    a.src = SITO.audio.sorgente((l.d.brano || {}).file, "sport-" + l.d.id, { stile: "sport", secondi: 40 });
    SITO.audio.registra(a);
    ["play", "pause", "timeupdate", "loadedmetadata"].forEach((t) => a.addEventListener(t, () => aggiorna(l)));
    l.audio = a;
    return a;
  }

  function aggiorna(l) {
    const a = l.audio;
    const suona = !!(a && !a.paused);
    const d = a && isFinite(a.duration) ? a.duration : 0;
    l.play.innerHTML = SITO.icona(suona ? "pausa" : "play", 2);
    l.play.setAttribute("aria-pressed", String(suona));
    l.play.setAttribute("aria-label", `${suona ? "Pausa" : "Riproduci"} ${(l.d.brano || {}).titolo || l.d.nome}`);
    l.barra.style.width = d ? `${(a.currentTime / d) * 100}%` : "0";
    l.tempo.textContent = `${SITO.audio.durataTesto(a ? a.currentTime : 0)} / ${d ? SITO.audio.durataTesto(d) : "--:--"}`;
    l.sezione.classList.toggle("suona", suona);
    const chip = document.querySelector(`.sport-nav a[href="#sport-${l.d.id}"]`);
    if (chip) chip.classList.toggle("suona", suona);
  }

  function alterna(l) {
    const a = audioDi(l);
    cambio++;                                   // annulla eventuali cambi automatici in corso
    a.volume = 1;
    if (a.paused) a.play().catch(() => SITO.ui.toast("Il browser ha bloccato l'audio: riprova."));
    else a.pause();
  }

  /* ---------- Cambio automatico del brano scorrendo ---------- */
  let cambio = 0;
  async function passaA(nuovo) {
    const vecchio = lettori.find((l) => l.audio && !l.audio.paused);
    if (!vecchio || vecchio === nuovo) return;
    const mio = ++cambio;
    await SITO.audio.dissolvi(vecchio.audio, 0, 500);
    if (mio !== cambio) return;
    vecchio.audio.pause();
    vecchio.audio.volume = 1;
    const a = audioDi(nuovo);
    a.volume = 0;
    try { await a.play(); } catch (e) { return; }
    if (mio !== cambio) return;
    SITO.audio.dissolvi(a, 1, 800);
  }

  function osservaSezioni() {
    if (!("IntersectionObserver" in window)) return;
    const oss = new IntersectionObserver((voci) => {
      voci.forEach((v) => {
        if (!v.isIntersecting) return;
        const l = lettori[Number(v.target.dataset.indice)];
        document.querySelectorAll(".sport-nav a").forEach((a) => a.classList.toggle("attiva", a.getAttribute("href") === `#sport-${l.d.id}`));
        if (S.cambioBranoAutomatico !== false) passaA(l);
      });
    }, { rootMargin: "-50% 0px -50% 0px" });   // conta la sezione che passa a metà schermo
    lettori.forEach((l) => oss.observe(l.sezione));
  }

  /* ---------- Pagina ---------- */
  function monta() {
    const s = SITO.ui.sezione("sport");
    const main = document.getElementById("sezione");
    document.title = `${s.titolo} — ${SITO.config.nome}`;
    const discipline = S.discipline || [];

    main.innerHTML = `
      ${SITO.ui.heroSezione(s, `<p class="sezione-intro">${esc(S.intro || "")}</p>`)}
      <nav class="sport-nav" aria-label="Discipline">
        <div class="contenitore sport-nav__riga">
          ${discipline.map((d) => `<a href="#sport-${esc(d.id)}" style="--fondo:${(d.colori || {}).fondo};--testo:${(d.colori || {}).testo}">${SITO.icona(d.icona || "trofeo", 2)}${esc(d.nome)}</a>`).join("")}
        </div>
      </nav>
      ${discipline.map(disciplina).join("")}`;

    discipline.forEach((d, i) => {
      const sezione = main.querySelector(`#sport-${d.id}`);
      const l = {
        d, sezione, audio: null,
        play: sezione.querySelector(".lettore__play"),
        barra: sezione.querySelector(".lettore__barra span"),
        tempo: sezione.querySelector(".lettore__tempo"),
      };
      lettori.push(l);
      l.play.addEventListener("click", () => alterna(l));
      sezione.querySelector(".lettore__barra").addEventListener("click", (e) => {
        const a = audioDi(l);
        const box = e.currentTarget.getBoundingClientRect();
        const k = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width));
        const salta = () => { a.currentTime = k * a.duration; aggiorna(l); };
        if (isFinite(a.duration)) salta(); else a.addEventListener("loadedmetadata", salta, { once: true });
      });
    });

    // un audio alla volta: se parte un video si ferma il brano, e viceversa
    main.querySelectorAll(".post__video").forEach((v) => SITO.audio.registra(v));

    SITO.ui.monta();
    osservaSezioni();

    // arrivati da un link tipo sport.html#sport-corsa: la sezione esiste solo ora
    if (location.hash) {
      const bersaglio = document.querySelector(location.hash.replace(/[^#\w-]/g, ""));
      if (bersaglio) bersaglio.scrollIntoView({ behavior: "instant" });
    }
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
