/* ==========================================================================
   COMPONENTI — header, footer e finestre condivisi da tutte le pagine.
   Ogni pagina HTML contiene solo:
     <div data-componente="header"></div> ... <div data-componente="footer"></div>
   e questo file li riempie leggendo js/dati/config.js e js/dati/sezioni.js.
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const cfg = () => SITO.config;

  /* Evita che testi con < > & rompano l'HTML */
  function esc(testo) {
    return String(testo ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  /* Finestra stile OS: SITO.ui.finestra({ titolo, colore, corpo, classe, tag }) */
  function finestra({ titolo, colore = "", corpo = "", classe = "", tag = "section", controlli = true }) {
    const variante = colore ? `finestra--${colore}` : "";
    const bottoni = controlli
      ? `<div class="finestra__controlli" aria-hidden="true"><span>_</span><span>□</span><span>×</span></div>`
      : `<div class="finestra__controlli" aria-hidden="true"><span>□</span></div>`;
    return `
      <${tag} class="finestra ${variante} ${classe}">
        <div class="finestra__barra">
          <span class="finestra__titolo">${esc(titolo)}</span>
          ${bottoni}
        </div>
        <div class="finestra__corpo">${corpo}</div>
      </${tag}>`;
  }

  function header(paginaAttiva) {
    const c = cfg();
    const voci = [{ titolo: "Home", pagina: "index.html", id: "home" }, ...SITO.sezioni];
    const link = voci.map((v) => {
      const attiva = v.id === paginaAttiva ? ` aria-current="page"` : "";
      return `<a class="nav__link" href="${v.pagina}"${attiva}>${esc(v.titolo)}</a>`;
    }).join("");
    return `
      <header class="header">
        <div class="contenitore header__riga">
          <a class="logo" href="index.html" aria-label="${esc(c.nome)} — home">
            ${c.logo ? `<img class="logo__img" src="${esc(c.logo)}" alt="" width="48" height="48">` : SITO.icona("pianeta", 3)}
            <span class="logo__testo">${esc(c.nome)}<small>${esc(c.sottonome)}</small></span>
          </a>
          <button class="nav-toggle" aria-expanded="false" aria-controls="nav-principale">MENU</button>
          <nav class="nav" id="nav-principale" aria-label="Principale">
            ${link}
            <a class="bottone bottone--teal" href="#contatti">Contatti</a>
          </nav>
          ${document.body.dataset.sottofondo && SITO.audio ? SITO.audio.bottoneSpeaker("header__speaker") : ""}
        </div>
      </header>`;
  }

  function footer() {
    const c = cfg();
    const f = c.footer;
    const social = c.social.map((s) => `
      <li>
        <a class="social" href="${esc(s.url)}" target="_blank" rel="noopener me">
          ${SITO.icona(s.icona || "stella", 3)}
          <span class="social__testo">
            <span class="social__nome">${esc(s.nome)}</span>
            ${s.utente ? `<span class="social__utente">${esc(s.utente)}</span>` : ""}
          </span>
          <span class="social__freccia" aria-hidden="true">↗</span>
        </a>
      </li>`).join("");
    const anno = new Date().getFullYear();
    const anni = anno > c.annoInizio ? `${c.annoInizio}–${anno}` : c.annoInizio;
    return `
      <footer class="footer" id="contatti">
        <div class="contenitore footer__griglia">
          <div class="footer__col">
            ${SITO.icona("busta", 4)}
            <div>
              <h2 class="footer__titolo">${esc(f.contattiTitolo)}</h2>
              <p class="footer__testo">${esc(f.contattiTesto)}</p>
              <div class="email-riga">
                <a class="email-box" data-email>[ attiva JavaScript per vedere l'email ]</a>
                <button type="button" class="email-copia" data-email-copia>COPIA</button>
              </div>
            </div>
          </div>
          <div class="footer__col footer__col--social">
            <div>
              <h2 class="footer__titolo">${esc(f.socialTitolo)}</h2>
              <ul class="lista-social">${social}</ul>
            </div>
          </div>
          <div class="footer__col">
            <div style="flex:1">
              <h2 class="footer__titolo">${esc(f.guestbookTitolo)}</h2>
              <p class="footer__testo">${esc(f.guestbookTesto)}</p>
              <form class="form-riga" data-guestbook>
                <label class="sr-only" for="guestbook-msg">Messaggio per il guestbook</label>
                <input id="guestbook-msg" type="text" placeholder="scrivi qualcosa di gentile..." maxlength="140">
                <button type="submit">FIRMA</button>
              </form>
            </div>
          </div>
          <div class="footer__col mascotte">
            <button type="button" class="mascotte__fungo" aria-label="Funghetto">${SITO.icona("fungo", 4)}</button>
            <div>
              <div class="mascotte__fumetto">${esc(f.mascotteFumetto)}</div>
              <p class="mascotte__grazie">${f.mascotteGrazie.map(esc).join("<br>")} <span class="cuore">♥</span></p>
            </div>
          </div>
        </div>
        <div class="footer__fondo">
          © ${anni} ${esc(c.nome)} • Fatto con <span class="cuore">♥</span> e pixel • ${esc(f.fondo)}
          ${SITO.psiche ? SITO.psiche.bottoneTrip() : ""}
        </div>
      </footer>`;
  }

  /* Intestazione comune delle pagine di sezione. "extra" = HTML aggiuntivo sotto il motto */
  function heroSezione(s, extra = "") {
    return `
      <section class="fascia sfondo-griglia sezione-hero gocciola gocciola--notte">
        <div class="contenitore sezione-hero__riga">
          ${SITO.icona(s.icona, 6)}
          <div>
            <h1 class="sezione-hero__titolo colore-${s.colore}">${esc(s.titolo)}</h1>
            <p class="sezione-hero__motto">${esc(s.motto)}</p>
            ${extra}
          </div>
          ${s.ospite ? `<span class="sezione-hero__ospite fluttua" aria-hidden="true">${SITO.sprite(s.ospite, 5)}</span>` : ""}
        </div>
      </section>`;
  }

  /* "2026-11-29" → "29.11.2026" */
  function data(iso) {
    if (!iso) return "";
    const [a, m, g] = iso.split("-");
    return `${g}.${m}.${a}`;
  }

  /* Attributi per i link: quelli verso altri siti si aprono in una nuova scheda */
  function attrLink(url) {
    return /^https?:\/\//.test(url || "") ? ` target="_blank" rel="noopener"` : "";
  }

  const sezione = (id) => SITO.sezioni.find((x) => x.id === id);

  /* Email anti-bot: nel codice ci sono solo i pezzi, qui vengono ricomposti */
  function email() {
    const p = cfg().email;
    return Array.isArray(p) ? `${p[0]}@${p[1]}.${p[2]}` : String(p || "");
  }

  function attivaEmail() {
    const indirizzo = email();
    document.querySelectorAll("[data-email]").forEach((a) => {
      a.textContent = indirizzo;
      a.href = "mailto:" + indirizzo;
    });
    document.querySelectorAll("[data-email-copia]").forEach((b) => {
      b.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(indirizzo);
          toast("Email copiata. Ora scrivimi qualcosa di bello.");
        } catch (e) {
          toast(indirizzo); // se la copia non è permessa, almeno la mostra
        }
      });
    });
  }

  /* Messaggio breve in basso */
  function toast(messaggio) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = messaggio;
    el.classList.add("visibile");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("visibile"), 2800);
  }

  /* Monta header/footer e attiva i comportamenti comuni.
     Va chiamata DOPO aver costruito il contenuto della pagina. */
  /* Frecce ← → passano alla pagina precedente/successiva del menu (Home, Sport, Sviluppo, Arte, Musica).
     Non interferiscono con: lightbox aperti, campi di testo, il vinile (che usa le frecce per il tempo),
     e la galleria (che usa le frecce per esplorare la stanza). */
  function collegaFrecceMenu() {
    if (document.body.classList.contains("pagina-galleria")) return;
    const ordine = ["index.html", ...SITO.sezioni.map((s) => s.pagina)];
    const corrente = document.body.dataset.pagina === "home" ? "index.html"
      : (SITO.sezioni.find((s) => s.id === document.body.dataset.pagina) || {}).pagina;
    const i = ordine.indexOf(corrente);
    if (i < 0) return;

    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable], canvas")) return;
      const aperto = document.querySelector(".lightbox:not([hidden])");
      if (aperto) return;
      const dove = ordine[(i + (e.key === "ArrowRight" ? 1 : -1) + ordine.length) % ordine.length];
      window.location.href = dove;
    });
  }

  /* Easter egg: N clic di fila sulla mascotte del footer aprono una pagina segreta
     (numero di clic e pagina in js/dati/segreti.js → mascotte) */
  function collegaMascotte() {
    const bottone = document.querySelector(".mascotte__fungo");
    const fumetto = document.querySelector(".mascotte__fumetto");
    const regola = SITO.segreti && SITO.segreti.mascotte;
    if (!bottone || !regola) return;
    const normale = fumetto ? fumetto.textContent : "";
    let clic = 0, timer = null;
    bottone.addEventListener("click", () => {
      clic++;
      clearTimeout(timer);
      timer = setTimeout(() => { clic = 0; if (fumetto) fumetto.textContent = normale; }, 1400);
      bottone.classList.remove("saltella");
      void bottone.offsetWidth; // riavvia l'animazione
      bottone.classList.add("saltella");
      if (SITO.audio) SITO.audio.bip(330 + clic * 70, 0.06);
      if (fumetto) fumetto.textContent = clic < regola.clic ? `BLIP${"!".repeat(Math.min(clic, 6))}` : "WOOOAH!";
      if (clic >= regola.clic) {
        clearTimeout(timer);
        if (SITO.audio) [660, 880, 1320].forEach((f, i) => SITO.audio.bip(f, 0.12, i * 0.09));
        document.documentElement.classList.add("trip");
        setTimeout(() => { window.location.href = regola.pagina; }, 700);
      }
    });
  }

  function monta() {
    const pagina = document.body.dataset.pagina || "home";
    const h = document.querySelector('[data-componente="header"]');
    const f = document.querySelector('[data-componente="footer"]');
    if (h) h.outerHTML = header(pagina);
    if (f) f.outerHTML = footer();
    attivaEmail();

    // Sottofondo con altoparlante nell'header. data-sottofondo="sito" = loop 8 bit generato qui;
    // la Home e le pagine segrete hanno il loro brano (lo fanno partire i loro script).
    collegaFrecceMenu();
    collegaMascotte();

    const sottofondo = document.body.dataset.sottofondo;
    if (sottofondo === "sito" && SITO.audio) {
      SITO.audio.sottofondo({ chiave: sottofondo, seme: `${sottofondo}-8bit`, stile: "chip", volume: 0.3 });
    }

    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("nav-principale");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const aperta = nav.classList.toggle("aperta");
        toggle.setAttribute("aria-expanded", aperta);
      });
      nav.addEventListener("click", (e) => {
        if (e.target.closest("a")) { nav.classList.remove("aperta"); toggle.setAttribute("aria-expanded", "false"); }
      });
    }

    // Guestbook: per ora senza server, risponde con un messaggio ironico
    document.querySelectorAll("[data-guestbook]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        toast("Guestbook in costruzione. Il tuo messaggio è stato affidato al vento.");
        form.reset();
      });
    });

    // Link segnaposto "#": avvisa invece di saltare in cima alla pagina
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href="#"]');
      if (a) { e.preventDefault(); toast("Link in arrivo. Torna quando la luna è piena."); }
    });

    if (SITO.psiche) SITO.psiche.monta();
  }

  SITO.ui = { esc, finestra, header, footer, toast, monta, email, heroSezione, data, attrLink, sezione };
})();
