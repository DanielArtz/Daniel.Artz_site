/* ==========================================================================
   GALLERIA — stanza virtuale esplorabile (galleria.html?g=ID).
   - tieni premuto e trascina (mouse o dito) per muoverti in ogni direzione
   - rotella / trackpad / frecce da tastiera funzionano uguale
   - clic su un'opera = la apre in grande
   - musica di sottofondo con altoparlante nella barra in basso
   Posizioni delle opere: automatiche, oppure scritte a mano in
   css/gallerie-posizioni.css. Aggiungi ?modifica al link
   (es. galleria.html?g=funghi-cosmici&modifica) per spostarle col mouse e
   copiare il CSS già pronto.
   ========================================================================== */
(function () {
  const { esc } = SITO.ui;
  const A = SITO.arte || { gallerie: [] };
  const parametri = new URLSearchParams(location.search);
  const MODIFICA = parametri.has("modifica");
  const MARGINE = 260;                          // spazio vuoto attorno alle opere
  const riduciMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let g, vista, mondo, W = 0, H = 0;
  const pos = { x: 0, y: 0, vx: 0, vy: 0, tx: null, ty: null };

  /* ---------- Disposizione automatica (se il CSS non dice altro) ---------- */
  function disposizione(opere) {
    const r = SITO.audio.casuale("disposizione-" + g.id);
    const colonne = Math.max(2, Math.ceil(Math.sqrt(opere.length * 1.6)));
    const cellaL = 470, cellaA = 430;
    return opere.map((o, i) => {
      const col = i % colonne, riga = Math.floor(i / colonne);
      const [fw, fh] = String(o.formato || "4/3").split("/").map(Number);
      const largo = fw / (fh || 1) > 1.2;
      return {
        x: Math.round(MARGINE + col * cellaL + (riga % 2) * cellaL * 0.35 + r() * 90),
        y: Math.round(MARGINE + 60 + riga * cellaA + r() * 110 - (col % 2) * 50),
        w: Math.round((largo ? 300 : 200) + r() * 150),
      };
    });
  }

  function opera(o, i, p) {
    const colore = SITO.arteComune.colore(g, o, i);
    return `
      <figure class="opera finestra finestra--${colore}" id="opera-${esc(g.id)}-${esc(o.id)}" data-indice="${i}"
              style="--auto-x:${p.x}px;--auto-y:${p.y}px;--auto-w:${p.w}px">
        <figcaption class="finestra__barra">
          <span class="finestra__titolo">${esc(o.titolo)}</span>
          <span class="finestra__controlli" aria-hidden="true"><span>_</span><span>□</span><span>×</span></span>
        </figcaption>
        <div class="finestra__corpo opera__corpo">${SITO.arteComune.media(o, `${g.id}-${o.id}`)}</div>
        ${MODIFICA ? `<span class="opera__maniglia" title="Trascina per ridimensionare"></span>` : ""}
      </figure>`;
  }

  /* Funghetti e stelle sparsi: danno il senso del movimento mentre esplori */
  function decori() {
    const r = SITO.audio.casuale("decori-" + g.id);
    const tipi = ["stella", "fungoMini", "stella", "fungoBlu", "fiore", "stella", "occhio", "funghetto"];
    const n = Math.round((W * H) / 160000);
    let html = "";
    for (let i = 0; i < n; i++) {
      const tipo = tipi[Math.floor(r() * tipi.length)];
      const classe = tipo === "stella" ? "scintilla" : "fluttua";
      html += `<span class="decoro galleria__decoro ${classe}" style="left:${Math.round(r() * (W - 60))}px;top:${Math.round(r() * (H - 60))}px;animation-delay:-${(r() * 4).toFixed(1)}s">${SITO.sprite(tipo, 2 + Math.floor(r() * 3))}</span>`;
    }
    return html;
  }

  /* Misura il mondo dalle posizioni reali delle opere (anche se cambiate via CSS) */
  function misura() {
    let maxX = 0, maxY = 0;
    mondo.querySelectorAll(".opera").forEach((el) => {
      maxX = Math.max(maxX, el.offsetLeft + el.offsetWidth);
      maxY = Math.max(maxY, el.offsetTop + el.offsetHeight);
    });
    W = Math.max(maxX + MARGINE, vista.clientWidth);
    H = Math.max(maxY + MARGINE, vista.clientHeight);
    mondo.style.width = W + "px";
    mondo.style.height = H + "px";
  }

  /* ---------- Movimento ---------- */
  function limita() {
    const vw = vista.clientWidth, vh = vista.clientHeight;
    pos.x = W <= vw ? (vw - W) / 2 : Math.min(0, Math.max(vw - W, pos.x));
    pos.y = H <= vh ? (vh - H) / 2 : Math.min(0, Math.max(vh - H, pos.y));
  }
  function applica() {
    limita();
    mondo.style.transform = `translate3d(${Math.round(pos.x)}px, ${Math.round(pos.y)}px, 0)`;
    aggiornaMinimappa();
  }

  let animando = false, ultimo = 0;
  function anima() {
    if (animando) return;
    animando = true;
    ultimo = performance.now();
    requestAnimationFrame(passo);
  }
  function passo(t) {
    const dt = Math.min(48, t - ultimo);
    ultimo = t;
    let ancora = false;
    if (pos.tx !== null) {                           // viaggio verso un punto
      const k = 1 - Math.pow(0.0015, dt / 1000);
      pos.x += (pos.tx - pos.x) * k;
      pos.y += (pos.ty - pos.y) * k;
      if (Math.abs(pos.tx - pos.x) < 0.5 && Math.abs(pos.ty - pos.y) < 0.5) { pos.x = pos.tx; pos.y = pos.ty; pos.tx = pos.ty = null; }
      else ancora = true;
    } else if (!trascina && (Math.abs(pos.vx) > 0.02 || Math.abs(pos.vy) > 0.02)) { // inerzia
      pos.x += pos.vx * dt;
      pos.y += pos.vy * dt;
      const attrito = Math.pow(0.994, dt);
      pos.vx *= attrito; pos.vy *= attrito;
      ancora = true;
    }
    applica();
    if (ancora) requestAnimationFrame(passo); else animando = false;
  }
  function vaiA(x, y, subito) {
    const vw = vista.clientWidth, vh = vista.clientHeight;
    const tx = W <= vw ? (vw - W) / 2 : Math.min(0, Math.max(vw - W, x));
    const ty = H <= vh ? (vh - H) / 2 : Math.min(0, Math.max(vh - H, y));
    pos.vx = pos.vy = 0;
    if (subito || riduciMovimento) { pos.x = tx; pos.y = ty; pos.tx = pos.ty = null; applica(); return; }
    pos.tx = tx; pos.ty = ty;
    anima();
  }
  const centra = (subito) => vaiA(vista.clientWidth / 2 - W / 2, vista.clientHeight / 2 - H / 2, subito);

  /* ---------- Trascinamento (vista, opere in modalità modifica) ---------- */
  let trascina = null;
  let zIndice = 10;

  function collegaInput() {
    vista.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      if (e.target.closest(".galleria__pannello")) return;
      const fig = e.target.closest(".opera");
      let tipo = "vista";
      if (MODIFICA && fig && e.target.closest(".opera__maniglia")) tipo = "ridimensiona";
      else if (MODIFICA && fig && e.target.closest(".finestra__barra")) tipo = "sposta";
      trascina = {
        tipo, fig, id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY,
        t: performance.now(), mosso: false,
        l0: fig ? fig.offsetLeft : 0, t0: fig ? fig.offsetTop : 0, w0: fig ? fig.offsetWidth : 0,
      };
      if (fig) fig.style.zIndex = ++zIndice;
      pos.vx = pos.vy = 0; pos.tx = pos.ty = null;
      try { vista.setPointerCapture(e.pointerId); } catch (err) {}
      vista.classList.add("presa");
    });

    vista.addEventListener("pointermove", (e) => {
      if (!trascina || e.pointerId !== trascina.id) return;
      const dx = e.clientX - trascina.x, dy = e.clientY - trascina.y;
      if (!trascina.mosso && Math.hypot(e.clientX - trascina.x0, e.clientY - trascina.y0) > 5) {
        trascina.mosso = true;
        document.body.classList.add("esplorata");
      }
      const ora = performance.now(), dt = Math.max(1, ora - trascina.t);
      trascina.x = e.clientX; trascina.y = e.clientY; trascina.t = ora;
      if (trascina.tipo === "vista") {
        pos.x += dx; pos.y += dy;
        pos.vx = pos.vx * 0.3 + (dx / dt) * 0.7;
        pos.vy = pos.vy * 0.3 + (dy / dt) * 0.7;
        applica();
      } else if (trascina.tipo === "sposta") {
        trascina.fig.style.setProperty("--x", Math.round(trascina.l0 + e.clientX - trascina.x0) + "px");
        trascina.fig.style.setProperty("--y", Math.round(trascina.t0 + e.clientY - trascina.y0) + "px");
        aggiornaPannello();
      } else {
        trascina.fig.style.setProperty("--w", Math.max(120, Math.round(trascina.w0 + e.clientX - trascina.x0)) + "px");
        aggiornaPannello();
      }
    });

    const fine = (e, annullato) => {
      if (!trascina || e.pointerId !== trascina.id) return;
      const t = trascina;
      trascina = null;
      vista.classList.remove("presa");
      if (!t.mosso && !annullato && t.fig && t.tipo === "vista") { apri(Number(t.fig.dataset.indice)); return; }
      if (t.tipo !== "vista") { misura(); disegnaMinimappa(); applica(); return; }
      // lasciata andare dopo una pausa: niente inerzia
      if (performance.now() - t.t > 80 || riduciMovimento) pos.vx = pos.vy = 0;
      anima();
    };
    vista.addEventListener("pointerup", (e) => fine(e, false));
    vista.addEventListener("pointercancel", (e) => fine(e, true));

    vista.addEventListener("wheel", (e) => {
      e.preventDefault();
      const k = e.deltaMode === 1 ? 32 : 1;      // alcune rotelle contano a righe
      pos.tx = pos.ty = null; pos.vx = pos.vy = 0;
      pos.x -= (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * k;
      pos.y -= (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * k;
      applica();
      document.body.classList.add("esplorata");
    }, { passive: false });

    document.addEventListener("keydown", (e) => {
      if (!document.querySelector(".lightbox").hidden) {
        if (e.key === "Escape") chiudi();
        if (e.key === "ArrowRight") apri(aperta + 1);
        if (e.key === "ArrowLeft") apri(aperta - 1);
        return;
      }
      if (e.target.closest("textarea, input")) return;
      const passi = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
      if (passi[e.key]) {
        e.preventDefault();
        const base = pos.tx !== null ? [pos.tx, pos.ty] : [pos.x, pos.y];
        vaiA(base[0] + passi[e.key][0] * 240, base[1] + passi[e.key][1] * 240);
        document.body.classList.add("esplorata");
      }
      if (e.key === "Home") centra();
    });

    window.addEventListener("resize", () => { misura(); disegnaMinimappa(); applica(); });
  }

  /* ---------- Minimappa ---------- */
  let scalaMappa = 1;
  function disegnaMinimappa() {
    const mappa = document.querySelector(".minimappa");
    if (!mappa) return;
    scalaMappa = Math.min(140 / W, 84 / H);
    mappa.style.width = Math.round(W * scalaMappa) + "px";
    mappa.style.height = Math.round(H * scalaMappa) + "px";
    mappa.querySelectorAll(".minimappa__punto").forEach((p) => p.remove());
    mondo.querySelectorAll(".opera").forEach((el) => {
      const p = document.createElement("span");
      p.className = "minimappa__punto";
      p.style.cssText = `left:${el.offsetLeft * scalaMappa}px;top:${el.offsetTop * scalaMappa}px;width:${Math.max(3, el.offsetWidth * scalaMappa)}px;height:${Math.max(3, el.offsetHeight * scalaMappa)}px`;
      mappa.appendChild(p);
    });
  }
  function aggiornaMinimappa() {
    const r = document.querySelector(".minimappa__vista");
    if (!r) return;
    r.style.cssText = `left:${-pos.x * scalaMappa}px;top:${-pos.y * scalaMappa}px;width:${Math.min(W, vista.clientWidth) * scalaMappa}px;height:${Math.min(H, vista.clientHeight) * scalaMappa}px`;
  }

  /* ---------- Lightbox ---------- */
  let aperta = -1;
  function apri(i) {
    const n = g.opere.length;
    if (!n) return;
    aperta = (i + n) % n;
    const o = g.opere[aperta];
    const box = document.querySelector(".lightbox");
    box.querySelector(".finestra").className = `finestra finestra--${SITO.arteComune.colore(g, o, aperta)}`;
    box.querySelector(".finestra__titolo").textContent = `${o.titolo} (${aperta + 1}/${n})`;
    box.querySelector(".lightbox__media").innerHTML = SITO.arteComune.media(o, `${g.id}-${o.id}`, 8);
    box.querySelector(".lightbox__testo").innerHTML = `${esc(o.titolo)}<small>${[o.anno, o.tecnica].filter(Boolean).map(esc).join(" · ")}</small>`;
    box.hidden = false;
    box.querySelector(".lightbox__chiudi").focus();
  }
  function chiudi() {
    document.querySelector(".lightbox").hidden = true;
    vista.focus({ preventScroll: true });
  }

  /* ---------- Modalità modifica: pannello col CSS da copiare ---------- */
  function aggiornaPannello() {
    const area = document.querySelector(".galleria__pannello textarea");
    if (!area) return;
    const righe = [...mondo.querySelectorAll(".opera")].map((el) =>
      `#${el.id} { --x: ${el.offsetLeft}px; --y: ${el.offsetTop}px; --w: ${el.offsetWidth}px; }`);
    area.value = `/* Galleria: ${g.id} */\n${righe.join("\n")}\n`;
  }

  /* ---------- Pagina ---------- */
  function monta() {
    const main = document.getElementById("galleria");
    g = A.gallerie.find((x) => x.id === parametri.get("g")) || A.gallerie[0];
    if (!g) {
      main.innerHTML = `<p style="padding:24px">Nessuna galleria in js/dati/arte.js. <a href="arte.html">Torna ad Arte</a></p>`;
      return;
    }
    document.title = `${g.titolo} — Gallerie — ${SITO.config.nome}`;
    if (MODIFICA) document.body.classList.add("modifica");

    const posti = disposizione(g.opere);
    main.innerHTML = `
      <div class="galleria__vista" tabindex="0" aria-label="Galleria ${esc(g.titolo)}: trascina o usa le frecce per esplorare, clic su un'opera per ingrandirla">
        <div class="galleria__mondo sfondo-griglia" id="galleria-${esc(g.id)}">
          <div class="galleria__insegna">
            <h1>${esc(g.titolo)}</h1>
            <p>${esc(g.descrizione || "")}</p>
          </div>
          ${g.opere.map((o, i) => opera(o, i, posti[i])).join("")}
        </div>
      </div>
      <p class="galleria__aiuto sticker sticker--sole" aria-hidden="true">✥ Tieni premuto e trascina</p>
      <nav class="barra-app" aria-label="Galleria">
        <a class="barra-app__start" href="arte.html">${SITO.icona("tavolozza", 2)}<span>Gallerie</span></a>
        <span class="barra-app__titolo">${esc(g.titolo)} · ${g.opere.length} opere</span>
        <button type="button" class="barra-app__bottone" data-centra title="Torna al centro">⌖<span> Centro</span></button>
        <div class="minimappa" aria-hidden="true"><span class="minimappa__vista"></span></div>
        ${SITO.audio.bottoneSpeaker("barra-app__speaker")}
      </nav>
      <div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Opera ingrandita">
        <div class="finestra">
          <div class="finestra__barra">
            <span class="finestra__titolo"></span>
            <span class="finestra__controlli"><button type="button" class="lightbox__chiudi" aria-label="Chiudi">×</button></span>
          </div>
          <div class="finestra__corpo">
            <div class="lightbox__media"></div>
            <div class="lightbox__riga">
              <p class="lightbox__testo"></p>
              <span class="lightbox__frecce">
                <button type="button" class="bottone bottone--notte" data-precedente aria-label="Opera precedente">←</button>
                <button type="button" class="bottone bottone--notte" data-successiva aria-label="Opera successiva">→</button>
              </span>
            </div>
          </div>
        </div>
      </div>
      ${MODIFICA ? `
        <aside class="galleria__pannello finestra finestra--sole">
          <div class="finestra__barra"><span class="finestra__titolo">Modalità modifica</span></div>
          <div class="finestra__corpo">
            <p>Trascina le opere dalla barra del titolo, ridimensionale dall'angolo in basso a destra.
               Poi copia questo testo in <b>css/gallerie-posizioni.css</b>.</p>
            <textarea readonly rows="8" spellcheck="false"></textarea>
            <button type="button" class="bottone bottone--notte" data-copia-css>Copia CSS</button>
          </div>
        </aside>` : ""}`;

    vista = main.querySelector(".galleria__vista");
    mondo = main.querySelector(".galleria__mondo");
    misura();
    mondo.insertAdjacentHTML("afterbegin", decori());
    disegnaMinimappa();
    centra(true);
    collegaInput();
    aggiornaPannello();

    // le immagini vere cambiano altezza quando arrivano: rimisura
    mondo.querySelectorAll("img").forEach((img) => img.addEventListener("load", () => { misura(); disegnaMinimappa(); applica(); }));

    main.querySelector("[data-centra]").addEventListener("click", () => centra());
    main.querySelector(".minimappa").addEventListener("click", (e) => {
      const box = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - box.left) / scalaMappa, y = (e.clientY - box.top) / scalaMappa;
      vaiA(vista.clientWidth / 2 - x, vista.clientHeight / 2 - y);
    });
    const lb = main.querySelector(".lightbox");
    lb.addEventListener("click", (e) => { if (e.target === lb) chiudi(); });
    lb.querySelector(".lightbox__chiudi").addEventListener("click", chiudi);
    lb.querySelector("[data-precedente]").addEventListener("click", () => apri(aperta - 1));
    lb.querySelector("[data-successiva]").addEventListener("click", () => apri(aperta + 1));
    const copia = main.querySelector("[data-copia-css]");
    if (copia) copia.addEventListener("click", async () => {
      const testo = main.querySelector(".galleria__pannello textarea").value;
      try { await navigator.clipboard.writeText(testo); SITO.ui.toast("CSS copiato. Incollalo in css/gallerie-posizioni.css"); }
      catch (e) { main.querySelector(".galleria__pannello textarea").select(); }
    });

    SITO.ui.monta();
    const m = g.musica || {};
    SITO.audio.sottofondo({ chiave: "galleria-" + g.id, seme: "galleria-" + g.id, stile: "ambient", file: m.file, volume: m.volume ?? 0.4 });
    vista.focus({ preventScroll: true });
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
