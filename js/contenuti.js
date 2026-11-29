/* ==========================================================================
   CONTENUTI — traduce i dati di ogni sezione (sport, arte, musica, sviluppo)
   in una lista uniforme, usata dalla Home per "Ultimo" e "In evidenza".
   Ogni voce: { titolo, data, tipo, testo, immagine, url, evidenza }
   Se aggiungi una sezione nuova, aggiungi qui una funzione col suo id.
   ========================================================================== */
window.SITO = window.SITO || {};

(function () {
  const LETTORI = {
    sport: () => ((SITO.sport && SITO.sport.discipline) || []).flatMap((d) =>
      d.post.map((p) => ({
        titolo: p.titolo || p.didascalia || d.nome,
        data: p.data, tipo: d.nome, testo: p.testo, immagine: p.immagine,
        url: `sport.html#sport-${d.id}`, evidenza: p.evidenza,
      }))),

    sviluppo: () => ((SITO.sviluppo && SITO.sviluppo.progetti) || []).map((p) => ({
      titolo: p.titolo, data: p.data, tipo: p.tipo || "progetto", testo: p.riassunto,
      immagine: p.copertina, url: `progetto.html?p=${encodeURIComponent(p.id)}`, evidenza: p.evidenza,
    })),

    arte: () => ((SITO.arte && SITO.arte.gallerie) || []).map((g) => ({
      titolo: g.titolo, data: g.data, tipo: "galleria", testo: g.descrizione,
      immagine: g.copertina || (g.opere.find((o) => o.immagine) || {}).immagine || null,
      url: `galleria.html?g=${encodeURIComponent(g.id)}`, evidenza: g.evidenza,
    })),

    musica: () => ((SITO.musica && SITO.musica.brani) || []).map((b) => ({
      titolo: b.titolo, data: b.data, tipo: "brano", testo: b.note,
      immagine: b.copertina, url: `musica.html#brano-${b.id}`, evidenza: b.evidenza,
    })),
  };

  function perSezione(id) {
    const lettore = LETTORI[id];
    return lettore ? lettore() : [];
  }

  /* Più recente per primo */
  function ordina(lista) {
    return [...lista].sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  }

  SITO.contenuti = { perSezione, ordina };
})();
