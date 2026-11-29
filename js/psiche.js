/* ==========================================================================
   PSICHE — decorazioni psichedeliche comuni a tutte le pagine.
   - prepara le tessere di sfondo (colature, carta da parati a funghi)
   - fa camminare il funghetto sopra il footer
   - gestisce la "modalità trip" (ricordata tra una visita e l'altra)
   Le scelte (quali funghi, testi) stanno in js/dati/config.js → decorazioni.
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const CHIAVE_TRIP = "sito-modalita-trip";

  function preparaSfondi() {
    const radice = document.documentElement.style;
    radice.setProperty("--goccia-arancio", SITO.iconaUrl("goccia", { colori: { x: "#ff7a3d" } }));
    radice.setProperty("--goccia-notte", SITO.iconaUrl("goccia", { colori: { x: "#1b1340" } }));
    radice.setProperty("--goccia-teal", SITO.iconaUrl("goccia", { colori: { x: "#2bb3a8" } }));
    radice.setProperty("--carta-funghi", SITO.iconaUrl("fungoMini", { pad: 8, colori: { k: "#5b3fa8", r: "#ff3fa4" } }));
  }

  function passeggiata() {
    const d = SITO.config.decorazioni || {};
    const footer = document.querySelector(".footer");
    if (!footer || d.passeggiata === false || footer.querySelector(".passeggiata")) return;
    footer.insertAdjacentHTML("afterbegin", `
      <div class="passeggiata" aria-hidden="true">
        <div class="passeggiata__omino">
          ${SITO.sprite("funghetto", 3, "fotogramma-a")}
          ${SITO.sprite("funghetto2", 3, "fotogramma-b")}
        </div>
      </div>
      <div class="arcobaleno" aria-hidden="true"></div>`);
  }

  function impostaTrip(attiva, annuncia) {
    document.documentElement.classList.toggle("trip", attiva);
    document.querySelectorAll("[data-trip]").forEach((b) => b.setAttribute("aria-pressed", attiva));
    try { localStorage.setItem(CHIAVE_TRIP, attiva ? "1" : "0"); } catch (e) { /* file:// o privacy */ }
    if (annuncia) {
      const t = (SITO.config.decorazioni || {}).trip || {};
      SITO.ui.toast(attiva ? t.accesa || "Trip acceso." : t.spenta || "Bentornato sulla terra.");
    }
  }

  function trip() {
    let salvata = false;
    try { salvata = localStorage.getItem(CHIAVE_TRIP) === "1"; } catch (e) {}
    impostaTrip(salvata, false);
    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-trip]")) return;
      impostaTrip(!document.documentElement.classList.contains("trip"), true);
    });
  }

  /* Bottone riutilizzabile per accendere/spegnere la modalità trip */
  function bottoneTrip(classe = "") {
    const t = (SITO.config.decorazioni || {}).trip || {};
    return `<button type="button" class="bottone-trip ${classe}" data-trip aria-pressed="false">${SITO.icona("fungoMini", 2)}${SITO.ui.esc(t.etichetta || "Modalità trip")}</button>`;
  }

  function monta() {
    preparaSfondi();
    passeggiata();
    trip();
  }

  SITO.psiche = { monta, bottoneTrip };
})();
