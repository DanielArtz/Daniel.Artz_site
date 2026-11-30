# Guida alle modifiche

Come aggiungere i tuoi file, cambiare i testi e chiedermi modifiche veloci.
Regola d'oro: **i contenuti stanno in `js/dati/`**, il resto è il motore e di solito non va toccato.

---

## 1. Aprire il sito

- **Il modo più semplice:** doppio clic su `index.html`.
- **Come sarà online (consigliato per provare le immagini):** apri un terminale nella cartella del sito e lancia
  `python -m http.server 8080`, poi vai su http://localhost:8080
- **Non vedi una modifica?** Premi **Ctrl+F5**: il browser a volte tiene in memoria la versione vecchia.

---

## 2. Dove sta cosa

```
index.html, sport.html, ...   le pagine (quasi vuote: si riempiono da sole)
js/dati/                      ← I TUOI CONTENUTI
  config.js                   nome, testi della Home, email, social, cool links, musica Home
  sezioni.js                  titolo, colore, icona e motto delle 4 sezioni
  musica.js                   brani (vinili)
  arte.js                     gallerie e opere
  sport.js                    discipline, colori, brani e post
  sviluppo.js                 progetti (cartucce)
assets/img/  assets/audio/    ← I TUOI FILE (immagini e mp3)
css/base.css                  colori e font di tutto il sito
css/gallerie-posizioni.css    dove stanno le opere nelle gallerie
```

Ogni file in `js/dati/` ha in cima la spiegazione di tutti i suoi campi.
Per aggiungere qualcosa: **copia un blocco `{ ... }` esistente, incollalo sotto e cambialo.**
Un campo a `null` significa "usa un segnaposto".

---

## 3. Aggiungere contenuti

### Nomi dei file
Minuscole, trattini al posto degli spazi, niente accenti: `tramonto-sul-mare.jpg`, non `Tramonto sul Mare!.JPG`.
Online i nomi distinguono maiuscole e minuscole: `Foto.jpg` e `foto.jpg` sono due file diversi.

### Formati consigliati
| Cosa | Formato | Misura |
|---|---|---|
| Brani | mp3 a 192 kbps | — |
| Foto e opere | jpg o webp | lato lungo max ~1600 px, sotto i 500 KB |
| Copertine progetti | png o jpg orizzontale 3:2 | anche piccola, diventa pixel art da sola |
| Copertine vinili | quadrata | anche piccola |

Se mi lasci le foto "grezze" in una cartella, le adatto io.

### Musica: un brano
1. Copia l'mp3 in `assets/audio/`, es. `assets/audio/spore.mp3`
2. In `js/dati/musica.js`, nel brano: `file: "assets/audio/spore.mp3"`
3. Facoltativo: `copertina: "assets/img/musica/spore.jpg"` (finisce sull'etichetta del vinile).

### Arte: un'opera o una galleria
- **Opera:** immagine in `assets/img/arte/NOME-GALLERIA/`, poi in `js/dati/arte.js` dentro `opere`:
  `{ id: "spora", titolo: "Spora", anno: 2026, tecnica: "acrilico", immagine: "assets/img/arte/funghi/spora.jpg" }`
- **Galleria nuova:** copia un blocco intero di galleria e cambia `id` (senza spazi), titolo e opere.
- **Spostare le opere:** apri la galleria aggiungendo `&modifica` al link
  (es. `galleria.html?g=funghi-cosmici&modifica`), trascinale dalla barra del titolo,
  ridimensionale dall'angolo, premi **Copia CSS** e incolla in `css/gallerie-posizioni.css`.
- **Musica della galleria:** `musica: { file: "assets/audio/galleria.mp3", volume: 0.4 }`

### Sport: un post o una disciplina
- **Post:** in `js/dati/sport.js`, nella lista `post` della disciplina:
  `{ data: "2026-12-01", titolo: "...", testo: "...", immagine: "assets/img/sport/parkour/salto.jpg", didascalia: "..." }`
  Solo testo? Togli `immagine`. Solo foto? Togli `testo`.
- **Disciplina nuova:** copia un blocco intero, cambia `id`, `nome`, `icona` e i quattro `colori`
  (`fondo`, `testo`, `accento`, `ombra`). Tieni `testo` molto scuro su fondi chiari e viceversa.
- **Brano:** `brano: { titolo: "...", file: "assets/audio/parkour.mp3" }`

### Sviluppo: un progetto (cartuccia)
In `js/dati/sviluppo.js` copia un progetto e compila: `copertina`, `riassunto`, `testo` (paragrafi),
`immagini`, `link` (es. `{ nome: "Codice", url: "https://github.com/..." }`) e `documentazione`
(titolo, testo e un eventuale blocco `codice`).

### Home
In `js/dati/config.js`: titoli e frasi della Home, email (divisa in pezzi contro i bot), social,
cool links, webring e `audio.home.file` per sostituire la musichetta 8 bit con un tuo mp3.

### "In evidenza" in Home
Metti `evidenza: true` a qualsiasi post, brano, galleria o progetto: compaiono i 3 più recenti.

---

## 4. Cambiare l'aspetto

- **Colori di tutto il sito:** variabili in cima a `css/base.css` (es. `--arancio: #ff7a3d;`).
- **Colore di una sezione:** `colore` in `js/dati/sezioni.js` (`arancio`, `teal`, `magenta`, `acido`).
- **Icone pixel:** in `js/pixel-icone.js` ogni icona è un disegno fatto di lettere (una lettera = un pixel colorato).
  Ogni personaggino "sprite" può anche essere sostituito con il percorso di una gif o png vera.
- **Funghi e decorazioni:** `decorazioni` in `js/dati/config.js`.

---

## 5. Chiedermi modifiche rapide

Funziona meglio se mi dici **cosa**, **dove** e **con quali file**. Esempi:

- *"Ho messo 3 mp3 in assets/audio, aggiungili alla Musica con questi titoli: ..."*
- *"In assets/img/arte/notte ci sono 6 foto: adattale e mettile nella galleria Notte al neon"*
- *"Nella pagina Sport il titolo dello skate è poco leggibile, scuriscilo"*
- *"Aggiungi una sezione Fotografia come Arte, con colore ciano"*
- *"Rendi più Y2K la barra in alto"*

Aiuta molto:
- uno **screenshot** di cosa non ti torna, oppure il nome della pagina e della zona ("footer", "terza cartuccia");
- dirmi su che dispositivo l'hai visto (telefono, tablet, computer).

Se servono file con nomi precisi te lo dico io prima di iniziare.

---

## 6. Da sapere

- **Audio:** i browser vietano la musica automatica. Il sottofondo parte al primo clic o tocco, se l'altoparlante non è spento; la scelta resta ricordata.
- **Segnaposto:** finché un campo è `null` il sito genera da solo immagini psichedeliche e brani 8 bit.
- **Guestbook:** per ora risponde con un messaggio ironico e non salva niente (serve un servizio esterno, si fa più avanti).
- **Email:** nel codice c'è solo a pezzi, viene ricomposta nel browser. Ferma i bot più comuni, non tutti.
- **Pubblicare online:** è un sito statico, va bene qualsiasi hosting gratuito per siti statici (es. GitHub Pages, Netlify, Cloudflare Pages). Basta caricare tutta la cartella.
- **Sezione nuova:** c'è un modello pronto, `js/pagine/sezione.js`; chiedimela e la collego io.

---

## 7. Versione dei file (cache)

Nelle pagine HTML i file CSS e JS finiscono con `?v=1`. Il browser li tiene in memoria,
quindi dopo una modifica va cambiato il numero (`?v=2`, `?v=3`...) in tutte le pagine:
così chi visita il sito scarica subito la versione nuova. Lo aggiorno io a ogni modifica.
Se vuoi farlo da solo, chiedimi "aggiorna la versione" (o usa Trova e sostituisci dell'editor su `?v=1` in tutti i file .html).

---

## 8. Easter egg e monete

Ogni segreto trovato regala una moneta (massimo 3). Le monete compaiono in alto a sinistra
nella Home, sopra il titolo, solo dopo averne trovata almeno una. Restano salvate nel browser
di chi visita (niente server).

| Segreto | Come ci si arriva | Pagina |
|---|---|---|
| Unicorno cosmico | scrivendo l'indirizzo a mano: `.../unicorno.html` | `unicorno.html` |
| Festa arcobaleno | 9 clic di fila sul funghetto in fondo alla pagina (footer) | `arcobaleno.html` |
| Terzo | in arrivo | — |

- **Testi, colori, personaggi e musica** dei segreti: `js/dati/segreti.js`.
- **Aggiungere il terzo:** copia `unicorno.html` con un nome nuovo, cambia `data-segreto="..."`
  e compila il terzo blocco in `js/dati/segreti.js` (al posto di `pagina: null`).
- **Rimettere le monete a zero (per provare):** nella console del browser
  `localStorage.removeItem("sito-monete")`.
- Le pagine segrete hanno `noindex`: i motori di ricerca non le mostrano. Chi legge il codice
  sorgente però può trovarle, come in ogni easter egg di un sito statico.
