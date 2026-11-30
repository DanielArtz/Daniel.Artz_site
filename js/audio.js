/* ==========================================================================
   AUDIO — tutto ciò che suona nel sito.
   1. Generatore di brani demo 8 bit (segnaposto finché non metti i tuoi mp3)
   2. Un solo audio alla volta: quando ne parte uno, gli altri si fermano
   3. Musica di sottofondo con bottone altoparlante (Home, gallerie)
   4. Fruscio "scratch" per i vinili
   Nota: i browser non permettono di far partire l'audio da solo; il sottofondo
   parte al primo clic/tocco/tasto del visitatore, se non l'ha spento prima.
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const FC = 22050;                       // frequenza di campionamento delle demo
  const CHIAVE_PREF = "sito-audio-sottofondo";

  /* ---------- 1. Generatore chiptune ---------- */
  function hash(t) {
    let h = 2166136261;
    t = String(t);
    for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function casuale(seme) {
    let s = hash(seme) || 1;
    return () => {
      s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0;
      return s / 4294967296;
    };
  }
  const scegli = (r, lista) => lista[Math.floor(r() * lista.length)];

  const SCALE = {
    maggiore: [0, 2, 4, 5, 7, 9, 11],
    minore: [0, 2, 3, 5, 7, 8, 10],
    dorica: [0, 2, 3, 5, 7, 9, 10],
  };
  const GIRI = {
    maggiore: [[0, 4, 5, 3], [0, 5, 3, 4], [0, 3, 0, 4], [5, 3, 0, 4]],
    minore: [[0, 5, 2, 6], [0, 3, 4, 0], [0, 6, 5, 6], [0, 5, 3, 4]],
    dorica: [[0, 3, 0, 3], [0, 6, 3, 0], [0, 4, 6, 3]],
  };
  /* Stili: bpm min/max, scala, batteria (0-2), arpeggio, pad, eco, basso */
  const STILI = {
    chip:    { bpm: [124, 140], scale: ["maggiore", "dorica"], batteria: 1, arpeggio: true, pad: false, eco: 0.22, basso: "ottave" },
    sport:   { bpm: [148, 166], scale: ["minore", "dorica"], batteria: 2, arpeggio: true, pad: false, eco: 0.15, basso: "galoppo" },
    vinile:  { bpm: [92, 120], scale: ["minore", "dorica", "maggiore"], batteria: 1, arpeggio: true, pad: true, eco: 0.3, basso: "ottave" },
    ambient: { bpm: [64, 78], scale: ["dorica", "maggiore"], batteria: 0, arpeggio: false, pad: true, eco: 0.45, basso: "lungo" },
    festa:   { bpm: [150, 164], scale: ["maggiore"], batteria: 2, arpeggio: true, pad: true, eco: 0.18, basso: "ottave" }, // pagine segrete
  };

  const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
  function grado(scala, radice, g) {
    const ott = Math.floor(g / 7);
    const i = ((g % 7) + 7) % 7;
    return radice + ott * 12 + scala[i];
  }

  function genera({ seme = "demo", stile = "chip", secondi = 40, loop = false } = {}) {
    const S = STILI[stile] || STILI.chip;
    const r = casuale(seme + "|" + stile);
    const bpm = S.bpm[0] + Math.round(r() * (S.bpm[1] - S.bpm[0]));
    const passo = 60 / bpm / 4;                 // un sedicesimo
    const battuta = passo * 16;
    const nBattute = Math.max(4, Math.round(secondi / battuta / 4) * 4);
    const durata = nBattute * battuta;
    const totale = Math.ceil(durata * FC);
    const buf = new Float32Array(totale + FC * 2);
    const nomeScala = scegli(r, S.scale);
    const scala = SCALE[nomeScala];
    const radice = 48 + Math.floor(r() * 8);
    const giro = scegli(r, GIRI[nomeScala]);

    /* Una nota: onda "quadra" | "triangolo" | "rumore" */
    function suona(t0, dur, f, onda, vol, o = {}) {
      const att = o.att ?? 0.004, ril = o.ril ?? 0.04, duty = o.duty ?? 0.5;
      const cala = o.cala ?? 0.3, vib = o.vib ?? 0, scivola = o.scivola ?? 0, periodo = o.periodo ?? 1;
      const i0 = Math.floor(t0 * FC);
      const n = Math.floor((dur + ril) * FC);
      let fase = 0, rumore = 0;
      for (let i = 0; i < n && i0 + i < buf.length; i++) {
        const t = i / FC;
        let inv = Math.min(1, t / att);
        inv *= t < dur ? 1 - cala * (t / dur) : (1 - cala) * Math.max(0, 1 - (t - dur) / ril);
        let ff = f;
        if (vib) ff *= 1 + vib * Math.sin(2 * Math.PI * 5.5 * t) * Math.min(1, t * 4);
        if (scivola) ff *= Math.pow(2, -scivola * t);
        fase += ff / FC; fase -= Math.floor(fase);
        let s;
        if (onda === "quadra") s = fase < duty ? 0.8 : -0.8;
        else if (onda === "triangolo") s = 4 * Math.abs(fase - 0.5) - 1;
        else { if (i % periodo === 0) rumore = Math.random() * 2 - 1; s = rumore; }
        buf[i0 + i] += s * inv * vol;
      }
    }

    /* Melodia: due motivi da 2 battute (A e B), struttura A A B A */
    function motivo() {
      const note = [];
      let g = 7 + Math.floor(r() * 4);
      for (let p = 0; p < 32;) {
        const forte = p % 4 === 0;
        if (r() < (forte ? 0.78 : 0.32)) {
          const lung = Math.min(scegli(r, [1, 2, 2, 2, 3, 4, 4, 6]), 32 - p);
          g += scegli(r, [-2, -1, -1, 0, 1, 1, 2, 3, -3]);
          g = Math.max(4, Math.min(15, g));
          note.push({ p, lung, g, forte });
          p += lung;
        } else p += scegli(r, [1, 2]);
      }
      return note;
    }
    const motivi = [motivo(), motivo()];
    const forma = [0, 0, 1, 0];
    const vicinoAccordo = (g, acc) => {
      for (const d of [0, 1, -1, 2, -2]) {
        const x = (((g + d - acc) % 7) + 7) % 7;
        if (x === 0 || x === 2 || x === 4) return g + d;
      }
      return g;
    };
    const leadOnda = stile === "ambient" ? "triangolo" : "quadra";
    const leadVol = stile === "ambient" ? 0.2 : 0.15;
    const intro = loop ? 0 : 2;

    for (let b = 0; b < nBattute; b++) {
      const t = b * battuta;
      const acc = giro[b % giro.length];
      const sezione = Math.floor(b / 2) % 4;
      const finale = !loop && b >= nBattute - 1;

      // basso
      const fondo = grado(scala, radice - 12, acc);
      if (S.basso === "lungo") suona(t, battuta * 0.95, freq(fondo), "triangolo", 0.3, { att: 0.05, ril: 0.2, cala: 0.4 });
      else for (let p = 0; p < 16; p += S.basso === "galoppo" ? 1 : 2) {
        if (S.basso === "galoppo" && p % 4 === 1) continue;
        const ottava = S.basso === "ottave" && p % 4 === 2 ? 12 : 0;
        suona(t + p * passo, passo * 0.9, freq(fondo + ottava), "triangolo", 0.3, { ril: 0.02 });
      }

      // pad
      if (S.pad) [0, 2, 4].forEach((k, j) =>
        suona(t, battuta, freq(grado(scala, radice, acc + k)) * (1 + j * 0.002), "triangolo", 0.055, { att: 0.25, ril: 0.4, cala: 0.2 }));

      // arpeggio
      if (S.arpeggio && b >= intro && (sezione === 2 || b % 2 === 1 || stile === "sport" || stile === "festa")) {
        for (let p = 0; p < 16; p++) {
          const k = [0, 2, 4, 7][p % 4];
          suona(t + p * passo, passo * 0.6, freq(grado(scala, radice + 12, acc + k)), "quadra", 0.045, { duty: 0.125, ril: 0.01 });
        }
      }

      // melodia
      if (b >= intro && !finale) {
        const m = motivi[forma[sezione]];
        const meta = b % 2;
        m.filter((n) => Math.floor(n.p / 16) === meta).forEach((n) => {
          const g = n.forte ? vicinoAccordo(n.g, acc) : n.g;
          suona(t + (n.p % 16) * passo, n.lung * passo * 0.92, freq(grado(scala, radice + 12, g)), leadOnda, leadVol,
            { duty: 0.25, vib: n.lung >= 3 ? 0.006 : 0, ril: 0.05 });
        });
      }

      // batteria
      if (S.batteria && b >= (loop ? 0 : 1) && !finale) {
        for (let p = 0; p < 16; p++) {
          if (p === 0 || p === 8 || (S.batteria > 1 && (p === 10 || p === 3)))
            suona(t + p * passo, 0.09, 150, "triangolo", 0.75, { scivola: 18, ril: 0.03, cala: 0.5 });
          if (p === 4 || p === 12) {
            suona(t + p * passo, 0.05, 0, "rumore", 0.28, { ril: 0.09, periodo: 2 });
            suona(t + p * passo, 0.04, 190, "triangolo", 0.25, { scivola: 6 });
          }
          if (p % 2 === 0 || S.batteria > 1) suona(t + p * passo, 0.012, 0, "rumore", p % 4 === 2 ? 0.11 : 0.06, { ril: 0.02 });
        }
      }
    }
    if (!loop) suona(durata - battuta, battuta, freq(grado(scala, radice, 0)), "triangolo", 0.25, { att: 0.01, ril: 1.2, cala: 0.6 });

    // eco (ritardo di un ottavo puntato)
    if (S.eco) {
      const d = Math.floor(passo * 3 * FC);
      for (let i = d; i < buf.length; i++) buf[i] += buf[i - d] * S.eco;
    }
    // in loop la coda dell'eco rientra all'inizio: niente stacchi
    if (loop) for (let i = totale; i < buf.length; i++) buf[i - totale] += buf[i];
    const fine = loop ? totale : Math.min(buf.length, totale + FC);

    let picco = 0;
    for (let i = 0; i < fine; i++) picco = Math.max(picco, Math.abs(buf[i]));
    const g = picco ? 0.85 / picco : 1;
    const dissolvenza = loop ? 0 : FC * 1.2;
    const dati = new DataView(new ArrayBuffer(44 + fine * 2));
    const scrivi = (o, s) => { for (let i = 0; i < s.length; i++) dati.setUint8(o + i, s.charCodeAt(i)); };
    scrivi(0, "RIFF"); dati.setUint32(4, 36 + fine * 2, true); scrivi(8, "WAVE");
    scrivi(12, "fmt "); dati.setUint32(16, 16, true); dati.setUint16(20, 1, true); dati.setUint16(22, 1, true);
    dati.setUint32(24, FC, true); dati.setUint32(28, FC * 2, true); dati.setUint16(32, 2, true); dati.setUint16(34, 16, true);
    scrivi(36, "data"); dati.setUint32(40, fine * 2, true);
    for (let i = 0; i < fine; i++) {
      let v = buf[i] * g;
      if (i < 200) v *= i / 200;
      if (dissolvenza && i > fine - dissolvenza) v *= (fine - i) / dissolvenza;
      dati.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true);
    }
    return { url: URL.createObjectURL(new Blob([dati], { type: "audio/wav" })), durata: fine / FC };
  }

  const cache = {};
  /* URL di una demo (generata una volta sola per pagina) */
  function demo(seme, opzioni = {}) {
    const chiave = JSON.stringify([seme, opzioni]);
    if (!cache[chiave]) cache[chiave] = genera({ seme, ...opzioni });
    return cache[chiave].url;
  }
  /* File vero se c'è, altrimenti demo */
  const sorgente = (file, seme, opzioni) => file || demo(seme, opzioni);

  /* ---------- 2. Un audio alla volta ---------- */
  const registrati = new Set();
  function registra(el) {
    if (registrati.has(el)) return el;
    registrati.add(el);
    el.addEventListener("play", () => {
      registrati.forEach((a) => { if (a !== el && !a.paused) a.pause(); });
    });
    return el;
  }

  /* Volume che sale/scende dolcemente; restituisce una Promise.
     Usa un timer (non requestAnimationFrame) così funziona anche a scheda nascosta. */
  function dissolvi(el, verso, ms = 600) {
    clearInterval(el._dissolvi);
    return new Promise((fatto) => {
      const da = el.volume, t0 = performance.now();
      el._dissolvi = setInterval(() => {
        const k = Math.min(1, (performance.now() - t0) / ms);
        el.volume = Math.max(0, Math.min(1, da + (verso - da) * k));
        if (k >= 1) { clearInterval(el._dissolvi); fatto(); }
      }, 30);
    });
  }

  function durataTesto(s) {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60), x = Math.floor(s % 60);
    return `${m}:${String(x).padStart(2, "0")}`;
  }

  /* ---------- 3. Musica di sottofondo + altoparlante ---------- */
  function preferenza() {
    try { return localStorage.getItem(CHIAVE_PREF) !== "0"; } catch (e) { return true; }
  }
  function salvaPreferenza(acceso) {
    try { localStorage.setItem(CHIAVE_PREF, acceso ? "1" : "0"); } catch (e) {}
  }

  function bottoneSpeaker(classe = "") {
    return `<button type="button" class="speaker ${classe}" data-audio-toggle aria-pressed="false" aria-label="Accendi la musica">${SITO.icona("muto", 2)}</button>`;
  }

  /* opzioni: { chiave, file, seme, stile, volume }
     chiave = nome per ricordare il punto del brano tra una pagina e l'altra */
  function sottofondo(op) {
    const el = registra(new Audio());
    el.loop = true;
    el.preload = "auto";
    const volume = op.volume ?? 0.4;
    const chiavePos = "sito-pos-" + op.chiave;

    function carica() {
      if (!el.src) el.src = sorgente(op.file, op.seme || op.chiave, { stile: op.stile || "chip", secondi: op.secondi || 32, loop: true });
    }
    el.addEventListener("loadedmetadata", () => {
      let p = 0;
      try { p = parseFloat(sessionStorage.getItem(chiavePos)) || 0; } catch (e) {}
      if (p > 0 && p < el.duration) el.currentTime = p;
    }, { once: true });
    window.addEventListener("pagehide", () => {
      try { sessionStorage.setItem(chiavePos, String(el.currentTime || 0)); } catch (e) {}
    });

    function aggiorna() {
      const suona = !el.paused;
      document.querySelectorAll("[data-audio-toggle]").forEach((b) => {
        b.innerHTML = SITO.icona(suona ? "altoparlante" : "muto", 2);
        b.setAttribute("aria-pressed", String(suona));
        b.setAttribute("aria-label", suona ? "Spegni la musica" : "Accendi la musica");
        b.title = suona ? "Spegni la musica" : "Accendi la musica";
        b.classList.toggle("in-attesa", !suona && preferenza());
      });
    }

    let inAttesa = null;
    function avvia() {
      carica();
      el.volume = 0;
      const p = el.play();
      if (p && p.then) {
        p.then(() => { dissolvi(el, volume, 900); smettiDiAspettare(); })
         .catch(() => { aggiorna(); });
      }
    }
    function smettiDiAspettare() {
      if (!inAttesa) return;
      ["pointerdown", "pointerup", "keydown", "touchend"].forEach((t) => document.removeEventListener(t, inAttesa, true));
      inAttesa = null;
    }

    el.addEventListener("play", aggiorna);
    el.addEventListener("pause", aggiorna);

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-audio-toggle]")) return;
      if (el.paused) { salvaPreferenza(true); avvia(); }
      else { salvaPreferenza(false); smettiDiAspettare(); el.pause(); }
      aggiorna();
    });

    if (preferenza()) {
      // il browser blocca l'avvio automatico: si riprova al primo gesto
      inAttesa = (e) => {
        if (e.target.closest && e.target.closest("[data-audio-toggle]")) return;
        if (e.key === "Escape") return;
        if (el.paused && preferenza()) avvia(); else smettiDiAspettare();
      };
      ["pointerdown", "pointerup", "keydown", "touchend"].forEach((t) => document.addEventListener(t, inAttesa, true));
      // si prova subito solo se il browser lo permette: così il brano demo
      // non viene generato per niente al caricamento della pagina
      const permesso = navigator.getAutoplayPolicy
        ? navigator.getAutoplayPolicy("mediaelement") === "allowed"
        : !!(navigator.userActivation && navigator.userActivation.hasBeenActive);
      if (permesso) avvia();
    }
    aggiorna();
    return el;
  }

  /* ---------- 4. Effetti: fruscio scratch e bip (Web Audio) ---------- */
  let ac = null, guadagno = null, filtro = null;
  function contesto() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
    }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }

  function scratch(intensita) {
    try {
      const c = contesto();
      if (!c) return;
      if (!guadagno) {
        const b = c.createBuffer(1, c.sampleRate, c.sampleRate);
        const d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        const src = c.createBufferSource();
        src.buffer = b; src.loop = true;
        filtro = c.createBiquadFilter();
        filtro.type = "bandpass"; filtro.Q.value = 3;
        guadagno = c.createGain(); guadagno.gain.value = 0;
        src.connect(filtro).connect(guadagno).connect(c.destination);
        src.start();
      }
      const k = Math.min(1, Math.abs(intensita));
      guadagno.gain.setTargetAtTime(k * 0.2, c.currentTime, 0.015);
      filtro.frequency.setTargetAtTime(350 + k * 2600, c.currentTime, 0.02);
    } catch (e) { /* audio non disponibile: pazienza */ }
  }

  /* Bip 8 bit breve (rispetta l'altoparlante spento) */
  function bip(frequenza = 880, durata = 0.08, ritardo = 0, onda = "square") {
    if (!preferenza()) return;
    try {
      const c = contesto();
      if (!c) return;
      const t = c.currentTime + ritardo;
      const o = c.createOscillator(), g = c.createGain();
      o.type = onda; o.frequency.setValueAtTime(frequenza, t);
      g.gain.setValueAtTime(0.06, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
      o.connect(g).connect(c.destination);
      o.start(t); o.stop(t + durata + 0.02);
    } catch (e) {}
  }

  SITO.audio = { genera, demo, sorgente, registra, dissolvi, durataTesto, sottofondo, bottoneSpeaker, scratch, bip, casuale };
})();
