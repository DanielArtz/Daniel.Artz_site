/* ==========================================================================
   MONETE — conta gli easter egg trovati (vedi js/dati/segreti.js).
   Le monete stanno nel browser del visitatore (localStorage): niente server.
     SITO.monete.trovate()   lista degli id trovati
     SITO.monete.trova(id)   assegna la moneta; true se è nuova
     SITO.monete.hud()       HTML del contatore della Home ("" se 0 monete)
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const CHIAVE = "sito-monete";
  const S = () => SITO.segreti || { massimo: 3, lista: [] };
  const validi = () => S().lista.slice(0, S().massimo).map((x) => x.id);

  function trovate() {
    let lista = [];
    try { lista = JSON.parse(localStorage.getItem(CHIAVE) || "[]"); } catch (e) {}
    return Array.isArray(lista) ? lista.filter((id) => validi().includes(id)) : [];
  }

  function trova(id) {
    if (!validi().includes(id)) return false;
    const lista = trovate();
    if (lista.includes(id)) return false;
    lista.push(id);
    try { localStorage.setItem(CHIAVE, JSON.stringify(lista)); } catch (e) {}
    return true;
  }

  /* Contatore: una casella per ogni moneta possibile, piena se trovata */
  function hud() {
    const prese = trovate();
    if (!prese.length) return "";
    const caselle = S().lista.slice(0, S().massimo).map((s, i) => {
      const presa = prese.includes(s.id);
      const titolo = presa ? `${s.titolo}: ${s.come || "trovata"}` : "Moneta ancora nascosta";
      const corpo = presa
        ? `<a href="${s.pagina}" class="monete__moneta" title="${SITO.ui.esc(titolo)}" style="animation-delay:${i * -0.4}s">${SITO.icona("moneta", 3)}</a>`
        : `<span class="monete__moneta monete__moneta--vuota" title="${titolo}">${SITO.icona("moneta", 3)}<b>?</b></span>`;
      return `<li>${corpo}</li>`;
    }).join("");
    return `
      <div class="monete" role="status" aria-label="Monete trovate: ${prese.length} su ${S().massimo}">
        <span class="monete__etichetta">MONETE</span>
        <ul class="monete__lista">${caselle}</ul>
        <span class="monete__conto">${prese.length}/${S().massimo}</span>
      </div>`;
  }

  SITO.monete = { trovate, trova, hud };
})();
