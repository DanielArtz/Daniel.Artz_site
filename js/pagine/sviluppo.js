/* ==========================================================================
   SVILUPPO — terminale verde su nero, progetti come cartucce sparse.
   - trascina una cartuccia (mouse) nella console: viene inserita e si apre
     la pagina del progetto
   - clic / tocco / Invio su una cartuccia: vola nella console da sola
   - Ctrl+clic o clic centrale: apre il progetto in una nuova scheda
   Progetti: js/dati/sviluppo.js
   ========================================================================== */
(function () {
  const { esc } = SITO.ui;
  const D = SITO.sviluppo || { progetti: [] };
  const C = SITO.sviluppoComune;
  const lento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TESTO_ATTESA = "> INSERISCI UNA CARTUCCIA";

  function cartuccia(p) {
    const r = SITO.audio.casuale("cartuccia-" + p.id);
    const ruota = (r() * 14 - 7).toFixed(1);
    const dx = Math.round(r() * 30 - 15), dy = Math.round(r() * 46 - 12);
    return `
      <a class="cartuccia" href="progetto.html?p=${encodeURIComponent(p.id)}" draggable="false" data-id="${esc(p.id)}"
         style="--colore:${esc(p.colore || "#39ff6a")};--ruota:${ruota}deg;--dx:${dx}px;--dy:${dy}px"
         aria-label="Carica il progetto ${esc(p.titolo)}">
        <span class="cartuccia__corpo">
          <span class="cartuccia__scanalature" aria-hidden="true"></span>
          <span class="cartuccia__etichetta">
            <canvas class="cartuccia__img" aria-hidden="true"></canvas>
            <span class="cartuccia__titolo">${esc(p.titolo)}</span>
          </span>
          <span class="cartuccia__freccia" aria-hidden="true">▼ ▼ ▼</span>
        </span>
        <span class="cartuccia__meta">${esc(p.tipo || "progetto")}.crt · ${esc((p.data || "").slice(0, 4))}</span>
      </a>`;
  }

  function console_() {
    return `
      <aside class="console" aria-label="Lettore di cartucce">
        <div class="console__corpo">
          <div class="console__fessura" aria-hidden="true"></div>
          <p class="console__schermo" aria-live="polite"><span data-schermo>${TESTO_ATTESA}</span><span class="cursore">_</span></p>
          <div class="console__pannello" aria-hidden="true">
            <span class="console__led"></span>
            <span class="console__marca">DANIEL-OS 8</span>
            <span class="console__tasti"><i></i><i></i></span>
          </div>
        </div>
      </aside>`;
  }

  /* ---------- Inserimento ---------- */
  let occupato = false;
  const schermo = () => document.querySelector("[data-schermo]");

  async function inserisci(el, giaDritta) {
    if (occupato) return;
    occupato = true;
    const href = el.getAttribute("href");
    const titolo = el.querySelector(".cartuccia__titolo").textContent;
    const cons = document.querySelector(".console");

    if (lento) {
      schermo().textContent = `> CARICAMENTO ${titolo.toUpperCase()}...`;
      location.href = href;
      return;
    }

    // su mobile la console può essere fuori schermo: prima la si porta in vista
    const rcPrima = cons.getBoundingClientRect();
    if (rcPrima.bottom > innerHeight || rcPrima.top < 0) {
      cons.scrollIntoView({ behavior: "smooth", block: "nearest" });
      await new Promise((ok) => setTimeout(ok, 450));
    }

    const corpo = el.querySelector(".cartuccia__corpo");
    const rc = cons.getBoundingClientRect();
    const rf = cons.querySelector(".console__fessura").getBoundingClientRect();
    const re = corpo.getBoundingClientRect();
    const w = corpo.offsetWidth, h = corpo.offsetHeight;

    // copia volante (il canvas va ricopiato a mano)
    const volante = corpo.cloneNode(true);
    volante.querySelector("canvas").getContext("2d").drawImage(corpo.querySelector("canvas"), 0, 0);
    volante.classList.add("cartuccia-volante");
    volante.style.cssText = `--colore:${el.style.getPropertyValue("--colore")};width:${w}px;height:${h}px;` +
      `left:${re.left + re.width / 2 - rc.left - w / 2}px;top:${re.top + re.height / 2 - rc.top - h / 2}px`;
    cons.appendChild(volante);
    el.classList.add("inserita");
    cons.classList.add("pronta");

    const scala = (rf.width * 0.7) / w;
    const x0 = re.left + re.width / 2, y0 = re.top + re.height / 2;
    const cx = rf.left + rf.width / 2;
    const sopra = rf.top - (h * scala) / 2 - 8;      // centro sopra la fessura
    const dentro = rf.top + (h * scala) / 2 + 6;     // centro sotto la fessura: nascosta
    const ruota = giaDritta ? "0deg" : el.style.getPropertyValue("--ruota");

    await volante.animate([
      { transform: `translate(0, 0) rotate(${ruota}) scale(${giaDritta ? 1.05 : 1})` },
      { transform: `translate(${cx - x0}px, ${sopra - y0}px) rotate(0deg) scale(${scala})` },
    ], { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" }).finished;
    SITO.audio.bip(220, 0.05);
    await volante.animate([
      { transform: `translate(${cx - x0}px, ${sopra - y0}px) scale(${scala})` },
      { transform: `translate(${cx - x0}px, ${dentro - y0}px) scale(${scala})` },
    ], { duration: 360, easing: "cubic-bezier(.6,0,.9,.6)", fill: "forwards" }).finished;

    SITO.audio.bip(110, 0.12, 0, "triangle");
    cons.classList.add("carica");
    await C.scrivi(schermo(), `> CARICAMENTO ${titolo.toUpperCase()}...`, 22);
    SITO.audio.bip(660, 0.06);
    SITO.audio.bip(1320, 0.1, 0.08);
    setTimeout(() => { location.href = href; }, 380);
  }

  /* Tornando indietro col browser la pagina può riapparire "congelata": si resetta */
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    occupato = false;
    document.querySelectorAll(".cartuccia-volante").forEach((v) => v.remove());
    document.querySelectorAll(".cartuccia").forEach((c) => { c.classList.remove("inserita", "in-mano"); c.style.translate = ""; });
    const cons = document.querySelector(".console");
    if (cons) cons.classList.remove("pronta", "carica");
    const s = schermo();
    if (s) s.textContent = TESTO_ATTESA;
  });

  /* ---------- Trascinamento (solo mouse/penna; col dito basta toccare) ---------- */
  function collega(el) {
    let presa = null, appenaTrascinata = false;
    const cons = () => document.querySelector(".console");
    const sopraConsole = (x, y) => {
      const r = cons().getBoundingClientRect();
      return x > r.left - 20 && x < r.right + 20 && y > r.top - 40 && y < r.bottom;
    };

    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || e.button || occupato) return;
      presa = { id: e.pointerId, x0: e.clientX, y0: e.clientY, mossa: false };
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
    });
    el.addEventListener("pointermove", (e) => {
      if (!presa || e.pointerId !== presa.id) return;
      const dx = e.clientX - presa.x0, dy = e.clientY - presa.y0;
      if (!presa.mossa && Math.hypot(dx, dy) < 6) return;
      if (!presa.mossa) { presa.mossa = true; el.classList.add("in-mano"); }
      el.style.translate = `calc(var(--dx) + ${dx}px) calc(var(--dy) + ${dy}px)`;
      cons().classList.toggle("pronta", sopraConsole(e.clientX, e.clientY));
    });
    const lascia = (e) => {
      if (!presa || e.pointerId !== presa.id) return;
      const p = presa;
      presa = null;
      if (!p.mossa) return;                       // era un clic: ci pensa l'evento click
      appenaTrascinata = true;
      setTimeout(() => { appenaTrascinata = false; }, 0);
      const dentro = sopraConsole(e.clientX, e.clientY);
      cons().classList.remove("pronta");
      if (dentro) {
        inserisci(el, true);   // l'originale resta nascosta: al suo posto vola la copia
      } else {
        el.classList.remove("in-mano");
        el.style.translate = "";                  // torna al suo posto (transizione CSS)
      }
    };
    el.addEventListener("pointerup", lascia);
    el.addEventListener("pointercancel", lascia);

    el.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;   // nuova scheda: va bene così
      e.preventDefault();
      if (appenaTrascinata) return;
      inserisci(el, false);
    });
  }

  /* ---------- Pagina ---------- */
  function monta() {
    const s = SITO.ui.sezione("sviluppo");
    const main = document.getElementById("sezione");
    document.title = `${s.titolo} — ${SITO.config.nome}`;
    const progetti = SITO.contenuti ? SITO.contenuti.ordina(D.progetti) : D.progetti;

    main.innerHTML = `
      <section class="terminale terminale--hero" aria-labelledby="titolo-sviluppo">
        <div class="contenitore">
          <p class="terminale__riga" data-digita="C:\\DANIEL-OS&gt; cd sviluppo">&nbsp;</p>
          <h1 class="terminale__titolo" id="titolo-sviluppo">${esc(s.titolo.toUpperCase())}<span class="cursore">█</span></h1>
          <p class="terminale__riga">${esc(s.motto)}</p>
          <p class="terminale__riga terminale__riga--tenue">${esc(D.intro || "")}</p>
        </div>
      </section>
      <section class="terminale terminale--banco" aria-label="Progetti">
        <div class="contenitore sviluppo__griglia">
          <div class="cartucce-area">
            <pre class="terminale__log">&gt; dir *.crt\n  ${progetti.length} ${progetti.length === 1 ? "cartuccia trovata" : "cartucce trovate"}</pre>
            <div class="cartucce">${progetti.map(cartuccia).join("") || "<p>Nessuna cartuccia. La console si annoia.</p>"}</div>
          </div>
          ${console_()}
        </div>
      </section>`;

    main.querySelectorAll(".cartuccia").forEach((el) => {
      const p = progetti.find((x) => x.id === el.dataset.id);
      C.etichetta(el.querySelector("canvas"), p);
      collega(el);
    });
    const prima = main.querySelector("[data-digita]");
    C.scrivi(prima, prima.dataset.digita.replace("&gt;", ">"), 35);

    SITO.ui.monta();
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
