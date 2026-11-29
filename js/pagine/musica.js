/* ==========================================================================
   MUSICA — i brani come vinili pixel.
   - clic (o Invio/Spazio) sul vinile: play / pausa, il vinile gira
   - afferra e trascina: il vinile gira con il puntatore e il brano va
     avanti (senso orario) o indietro (senso antiorario)
   - frecce da tastiera: ±5 secondi
   Il vinile è disegnato pixel per pixel a bassa risoluzione e ridisegnato
   a ogni fotogramma: così anche ruotando resta "pixel art" vera.
   Brani e impostazioni: js/dati/musica.js
   ========================================================================== */
(function () {
  const { esc } = SITO.ui;
  const M = SITO.musica || { brani: [] };
  const IMP = Object.assign({
    giriAlMinuto: 33, secondiPerGiro: 6, trascinamento: "rotazione",
    suonoScratch: true, continuaAlSuccessivo: true,
  }, M.impostazioni);

  const N = 48;                                   // lato del vinile in pixel "veri"
  const OMEGA = (IMP.giriAlMinuto / 60) * Math.PI * 2;
  const GIRO = Math.PI * 2;
  const R_ETICHETTA = 0.36, R_BUCO = 0.075;

  /* Palette del vinile (come vinile.jpg: neri bluastri e riflessi chiari) */
  const C = {
    bordo: [9, 7, 22], base: [21, 17, 43], solco: [34, 29, 66], scuro: [12, 9, 28],
    r1: [52, 47, 100], r2: [124, 118, 180], r3: [232, 228, 252], buco: [27, 19, 64],
  };
  const rgb = (hex) => {
    const h = String(hex || "#ff3fa4").replace("#", "");
    const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mescola = (a, b, k) => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * k));

  /* Geometria precalcolata: raggio (0..1) e angolo di ogni pixel */
  const RAG = new Float32Array(N * N), ANG = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = x + 0.5 - N / 2, dy = y + 0.5 - N / 2;
    RAG[y * N + x] = Math.hypot(dx, dy) / (N / 2);
    ANG[y * N + x] = Math.atan2(dy, dx);
  }
  const differenza = (a, b) => {
    let d = (a - b) % GIRO;
    if (d > Math.PI) d -= GIRO;
    if (d < -Math.PI) d += GIRO;
    return d;
  };

  function etichetta(v, r, ar, a) {
    let c = r < 0.15 ? v.col2 : v.col;
    // righe di "testo" stampate sull'etichetta: si vedono girare
    if (r > 0.19 && r < 0.31 && Math.cos(ar) > 0.8 && Math.floor(r * N) % 2 === 0) c = mescola(c, C.scuro, 0.45);
    if (r > 0.22 && r < 0.29 && Math.abs(differenza(ar, Math.PI)) < 0.32) c = v.col2;
    // luce fissa in alto a sinistra
    if (r > 0.17 && Math.cos(a + 2.3) > 0.82) c = mescola(c, [255, 255, 255], 0.28);
    return c;
  }

  function solchi(v, r, ar, a) {
    const rp = r * N / 2;
    let c = rp % 3 < 1 ? C.solco : C.base;
    if (r > 0.6 && r < 0.645) c = C.scuro;              // pausa tra due tracce
    if (r < R_ETICHETTA + 0.04) c = C.scuro;            // bordo dell'etichetta
    // polvere/graffi: girano con il disco
    for (const p of v.polvere) {
      if (Math.abs(r - p.r) < 0.035 && Math.abs(differenza(ar, p.a)) < p.l) { c = C.r1; break; }
    }
    // riflessi fissi (come la luce di una lampada): alto-sinistra e basso-destra
    const k = Math.cos(2 * (a + 2.36));
    if (k > 0) {
      const i = Math.pow(k, 3) * Math.max(0, 1 - Math.abs(r - 0.74) / 0.15);   // archi lungo i solchi
      if (i > 0.6) c = C.r3; else if (i > 0.36) c = C.r2; else if (i > 0.16) c = C.r1;
    }
    return c;
  }

  function disegna(v) {
    const d = v.img.data;
    const conCopertina = !!v.copertina;
    for (let i = 0; i < N * N; i++) {
      const r = RAG[i], o = i * 4;
      if (r > 1) { d[o + 3] = 0; continue; }
      const a = ANG[i], ar = a - v.angolo;
      let c;
      if (r > 0.94) c = C.bordo;
      else if (r < R_BUCO) c = C.buco;
      else if (r < R_ETICHETTA) c = conCopertina ? C.scuro : etichetta(v, r, ar, a);
      else c = solchi(v, r, ar, a);
      d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
    }
    v.ctx.putImageData(v.img, 0, 0);
    if (conCopertina) disegnaCopertina(v);
  }

  /* Copertina sull'etichetta: ruotata senza sfumature, a pixel */
  function disegnaCopertina(v) {
    const ctx = v.ctx, raggio = R_ETICHETTA * N / 2;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.beginPath(); ctx.arc(N / 2, N / 2, raggio, 0, GIRO); ctx.clip();
    ctx.translate(N / 2, N / 2); ctx.rotate(v.angolo);
    ctx.drawImage(v.copertina, -raggio, -raggio, raggio * 2, raggio * 2);
    ctx.restore();
    ctx.fillStyle = `rgb(${C.buco})`;
    for (let i = 0; i < N * N; i++) if (RAG[i] < R_BUCO) ctx.fillRect(i % N, Math.floor(i / N), 1, 1);
  }

  /* ---------- Audio di un vinile ---------- */
  const vinili = [];

  function audioDi(v) {
    if (v.audio) return v.audio;
    const a = new Audio();
    a.preload = "auto";
    a.src = SITO.audio.sorgente(v.brano.file, "vinile-" + v.brano.id, { stile: "vinile", secondi: 48 });
    SITO.audio.registra(a);
    a.addEventListener("play", () => stato(v));
    a.addEventListener("pause", () => stato(v));
    a.addEventListener("loadedmetadata", () => aggiornaTempo(v));
    a.addEventListener("ended", () => {
      stato(v);
      if (!IMP.continuaAlSuccessivo || v.trascina) return;
      const prossimo = vinili[vinili.indexOf(v) + 1];
      if (prossimo) {
        avvia(prossimo);
        prossimo.el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
    v.audio = a;
    return a;
  }

  const durata = (v) => (v.audio && isFinite(v.audio.duration) ? v.audio.duration : 0);
  const tempoAttuale = (v) => (v.trascina && v.trascina.avviato ? v.trascina.tempo : (v.audio ? v.audio.currentTime : 0));
  const suona = (v) => (v.trascina && v.trascina.avviato ? v.trascina.eraInPlay : !!(v.audio && !v.audio.paused));

  function aggiornaTempo(v) {
    const d = durata(v), t = tempoAttuale(v);
    v.barra.style.width = d ? `${(t / d) * 100}%` : "0";
    v.tempo.textContent = SITO.audio.durataTesto(t);
    v.durata.textContent = d ? SITO.audio.durataTesto(d) : "--:--";
  }

  function stato(v) {
    const on = suona(v);
    v.el.classList.toggle("suona", on);
    v.canvas.setAttribute("aria-pressed", String(on));
    v.canvas.setAttribute("aria-label", `${on ? "Metti in pausa" : "Riproduci"} ${v.brano.titolo}`);
    aggiornaInOnda();
    sveglia();
  }

  function avvia(v) {
    const a = audioDi(v);
    if (a.ended || (durata(v) && a.currentTime >= durata(v) - 0.05)) a.currentTime = 0;
    a.playbackRate = 1;
    const p = a.play();
    if (p && p.catch) p.catch(() => SITO.ui.toast("Il browser ha bloccato l'audio: riprova a cliccare."));
  }
  function alterna(v) {
    const a = audioDi(v);
    if (a.paused) avvia(v); else a.pause();
  }

  /* ---------- Animazione ---------- */
  let animando = false, ultimo = 0;
  function sveglia() {
    if (animando) return;
    animando = true;
    ultimo = performance.now();
    requestAnimationFrame(ciclo);
  }
  function ciclo(t) {
    const dt = Math.min(0.05, (t - ultimo) / 1000);
    ultimo = t;
    let ancora = false;
    for (const v of vinili) {
      const tr = v.trascina;
      if (tr && tr.avviato) {
        // puntatore fermo: la velocità del trascinamento si spegne
        if (t - tr.tUltimo > 50) { tr.vel *= 0.6; suonoTrascinamento(v); }
        aggiornaTempo(v);
        ancora = true;
        continue;
      }
      const obiettivo = v.audio && !v.audio.paused ? OMEGA : 0;
      v.vel += (obiettivo - v.vel) * Math.min(1, dt * 4);   // avvio/frenata morbidi
      if (Math.abs(v.vel) > 0.002) {
        v.angolo += v.vel * dt;
        disegna(v);
        ancora = true;
      } else v.vel = 0;
      if (obiettivo) { aggiornaTempo(v); ancora = true; }
    }
    if (ancora) requestAnimationFrame(ciclo); else animando = false;
  }

  /* ---------- Trascinamento ---------- */
  function suonoTrascinamento(v) {
    const a = v.audio, tr = v.trascina;
    if (!a || !tr) return;
    const vel = tr.vel;                         // secondi di brano al secondo
    if (vel > 0.35) {
      // avanti abbastanza veloce: il brano suona alla velocità della mano
      a.playbackRate = Math.max(0.5, Math.min(4, vel));
      try { a.preservesPitch = false; } catch (e) {}
      if (Math.abs(a.currentTime - tr.tempo) > 0.3) a.currentTime = tr.tempo;
      if (a.paused) a.play().catch(() => {});
      if (IMP.suonoScratch) SITO.audio.scratch(0.12);
    } else {
      // fermo o all'indietro: si sposta la posizione e si sente il fruscio
      if (!a.paused) a.pause();
      const ora = performance.now();
      if (ora - tr.ultimoSalto > 70 && Math.abs(a.currentTime - tr.tempo) > 0.02) { a.currentTime = tr.tempo; tr.ultimoSalto = ora; }
      if (IMP.suonoScratch) SITO.audio.scratch(Math.min(1, Math.abs(vel) / 3));
    }
  }

  function collegaTrascinamento(v) {
    const cv = v.canvas;
    const angoloPuntatore = (e, tr) => Math.atan2(e.clientY - tr.cy, e.clientX - tr.cx);

    cv.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      const a = audioDi(v);
      const box = cv.getBoundingClientRect();
      const tr = {
        id: e.pointerId, cx: box.left + box.width / 2, cy: box.top + box.height / 2, raggio: box.width / 2,
        x0: e.clientX, y0: e.clientY, ultimoY: e.clientY, avviato: false,
        eraInPlay: !a.paused, tempo: a.currentTime || 0, vel: 0,
        tUltimo: performance.now(), ultimoSalto: 0,
      };
      tr.ultimoAng = angoloPuntatore(e, tr);
      v.trascina = tr;
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    });

    cv.addEventListener("pointermove", (e) => {
      const tr = v.trascina;
      if (!tr || e.pointerId !== tr.id) return;
      const ang = angoloPuntatore(e, tr);
      const distanza = Math.hypot(e.clientX - tr.cx, e.clientY - tr.cy);
      let d;
      if (IMP.trascinamento === "verticale" || distanza < tr.raggio * 0.2) {
        d = ((e.clientY - tr.ultimoY) / tr.raggio) * 1.4;   // giù = avanti
      } else {
        d = differenza(ang, tr.ultimoAng);
      }
      tr.ultimoAng = ang;
      tr.ultimoY = e.clientY;

      if (!tr.avviato) {
        if (Math.hypot(e.clientX - tr.x0, e.clientY - tr.y0) < 5) return;  // ancora un clic
        tr.avviato = true;
        v.el.classList.add("trascinando");
        if (!v.audio.paused) v.audio.pause();
        v.vel = 0;
      }
      const dT = (d / GIRO) * IMP.secondiPerGiro;
      tr.tempo = Math.max(0, Math.min(durata(v) || 9999, tr.tempo + dT));
      const ora = performance.now();
      const dtm = Math.max(8, ora - tr.tUltimo) / 1000;
      tr.tUltimo = ora;
      tr.vel = tr.vel * 0.5 + (dT / dtm) * 0.5;
      v.angolo += d;
      disegna(v);
      suonoTrascinamento(v);
      sveglia();
    });

    const fine = (e, annullato) => {
      const tr = v.trascina;
      if (!tr || e.pointerId !== tr.id) return;
      v.trascina = null;
      v.el.classList.remove("trascinando");
      SITO.audio.scratch(0);
      if (!tr.avviato) {
        if (!annullato) alterna(v);
        return;
      }
      const a = v.audio;
      a.playbackRate = 1;
      try { a.preservesPitch = true; } catch (err) {}
      a.currentTime = tr.tempo;
      if (tr.eraInPlay) { a.play().catch(() => {}); v.vel = OMEGA * 0.4; } else { a.pause(); v.vel = 0; }
      stato(v);
      aggiornaTempo(v);
    };
    cv.addEventListener("pointerup", (e) => fine(e, false));
    cv.addEventListener("pointercancel", (e) => fine(e, true));
    cv.addEventListener("lostpointercapture", (e) => fine(e, true));

    cv.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alterna(v); return; }
      const passi = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 };
      if (passi[e.key] === undefined) return;
      e.preventDefault();
      const a = audioDi(v);
      a.currentTime = Math.max(0, Math.min(durata(v) || 0, a.currentTime + passi[e.key]));
      v.angolo += (passi[e.key] / IMP.secondiPerGiro) * GIRO;
      disegna(v);
      aggiornaTempo(v);
    });

    // clic sulla barra = salta in quel punto
    v.barra.parentElement.addEventListener("click", (e) => {
      const a = audioDi(v);
      const box = e.currentTarget.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width));
      const salta = () => { a.currentTime = k * durata(v); aggiornaTempo(v); };
      if (durata(v)) salta(); else a.addEventListener("loadedmetadata", salta, { once: true });
    });
  }

  /* ---------- "In onda": promemoria fisso del brano che suona ---------- */
  function aggiornaInOnda() {
    const box = document.querySelector(".in-onda");
    if (!box) return;
    const attivo = vinili.find((v) => suona(v));
    box.hidden = !attivo;
    if (attivo) {
      box.querySelector("[data-in-onda-titolo]").textContent = attivo.brano.titolo;
      box._vinile = attivo;
    }
  }

  /* ---------- Pagina ---------- */
  function disco(b) {
    return `
      <article class="disco" id="brano-${esc(b.id)}">
        <div class="disco__piatto">
          <canvas class="disco__vinile" width="${N}" height="${N}" tabindex="0" role="button"
                  aria-pressed="false" aria-label="Riproduci ${esc(b.titolo)}"></canvas>
        </div>
        <div class="disco__info">
          <h3 class="disco__titolo">${esc(b.titolo)}</h3>
          <p class="disco__meta">${esc(b.artista || "")}${b.data ? ` · ${SITO.ui.data(b.data)}` : ""}</p>
          <div class="lettore__barra disco__barra" title="Clicca per saltare"><span></span></div>
          <p class="disco__tempo"><span data-tempo>0:00</span> / <span data-durata>--:--</span></p>
          ${b.note ? `<p class="disco__note">${esc(b.note)}</p>` : ""}
        </div>
      </article>`;
  }

  function monta() {
    const s = SITO.ui.sezione("musica");
    const main = document.getElementById("sezione");
    document.title = `${s.titolo} — ${SITO.config.nome}`;
    const brani = M.brani || [];

    main.innerHTML = `
      ${SITO.ui.heroSezione(s, `<p class="sezione-intro">${esc(M.intro || "")}</p>`)}
      <section class="fascia musica-scaffale" aria-label="Brani">
        <div class="contenitore">
          <div class="intestazione-fascia">
            <h2>LA PILA DI VINILI</h2>
            <p>${brani.length} ${brani.length === 1 ? "brano" : "brani"} · clic per suonare, trascina per scorrere</p>
          </div>
          <div class="dischi">${brani.map(disco).join("") || "<p>Nessun brano, per ora. Silenzio d'autore.</p>"}</div>
        </div>
      </section>
      <div class="in-onda" hidden>
        <span class="in-onda__icona">${SITO.icona("cassetta", 2)}</span>
        <span class="in-onda__testo">In onda: <strong data-in-onda-titolo></strong></span>
        <button type="button" class="in-onda__pausa" aria-label="Pausa">${SITO.icona("pausa", 2)}</button>
      </div>`;

    brani.forEach((b, i) => {
      const el = document.getElementById(`brano-${b.id}`);
      const canvas = el.querySelector("canvas");
      const ctx = canvas.getContext("2d");
      const r = SITO.audio.casuale("polvere-" + b.id);
      const v = {
        brano: b, el, canvas, ctx, img: ctx.createImageData(N, N),
        angolo: r() * GIRO, vel: 0, audio: null, trascina: null, copertina: null,
        col: rgb(b.colore), col2: rgb(b.colore2 || "#fff4dc"),
        polvere: Array.from({ length: 3 }, () => ({ r: 0.45 + r() * 0.45, a: r() * GIRO, l: 0.08 + r() * 0.1 })),
        barra: el.querySelector(".disco__barra span"),
        tempo: el.querySelector("[data-tempo]"),
        durata: el.querySelector("[data-durata]"),
      };
      vinili.push(v);
      collegaTrascinamento(v);
      disegna(v);
      if (b.copertina) {
        const img = new Image();
        img.onload = () => {
          // rimpicciolita a pochi pixel: resta pixel art anche se è una foto
          const piccola = document.createElement("canvas");
          piccola.width = piccola.height = Math.round(R_ETICHETTA * N);
          const pc = piccola.getContext("2d");
          pc.drawImage(img, 0, 0, piccola.width, piccola.height);
          v.copertina = piccola;
          disegna(v);
        };
        img.src = b.copertina;
      }
    });

    document.querySelector(".in-onda__pausa").addEventListener("click", () => {
      const v = document.querySelector(".in-onda")._vinile;
      if (v && v.audio) v.audio.pause();
    });

    SITO.ui.monta();

    // arrivati da un link tipo musica.html#brano-spore: evidenzia il disco
    if (location.hash) {
      const bersaglio = document.querySelector(location.hash.replace(/[^#\w-]/g, ""));
      if (bersaglio) bersaglio.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }

  document.addEventListener("DOMContentLoaded", monta);
})();
