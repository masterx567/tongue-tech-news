# Tongue Tech News

Web app che mostra le ultime notizie del mondo tech prese da [Hacker News](https://github.com/HackerNews/API).

L'ho realizzata per il progetto JavaScript Avanzato di start2impact, immaginando di lavorare nel team di **Tongue**, che porta l'informazione sugli smartphone in modo rapido e chiaro.

## Demo online

**[Prova l'app](https://masterx567.github.io/tongue-tech-news/)**

![Screenshot dell'app](img/screenshot.png)

## Cosa fa

- All'avvio mostra le **10 news più recenti** con titolo, link e data di pubblicazione.
- Il pulsante **Carica altre notizie** (il "Load more" della consegna) carica le 10 news successive.
- Un contatore dice quante news hai visto.
- Tutta la card è cliccabile.
- Ogni card mostra sito di provenienza, punti, numero di commenti (con link alla discussione), autore e da quanto tempo è uscita ("5 min fa").
- Le news con almeno 10 punti o 5 commenti hanno l'etichetta **Popolare**.
- Mentre le news arrivano compaiono delle card grigie animate.
- L'header resta fisso in alto mentre si scorre.
- **Ricerca** per parola tra le news già caricate.
- **Tema scuro** automatico se il telefono o il computer lo usano.
- Su telefono il pulsante è largo, per premerlo facilmente col pollice.
- Pagina **Privacy e Cookie Policy**.
- L'app non usa cookie né strumenti di tracciamento.
- Se una notizia non arriva, le altre si vedono lo stesso e quella mancante viene richiesta al caricamento successivo.
- Se non ne arriva nessuna compare un messaggio di errore e si può riprovare dallo stesso punto.
- Se una chiamata non risponde entro 10 secondi viene considerata fallita, così il caricamento finisce sempre.
- L'errore resta visibile anche usando la ricerca, fino al tentativo successivo.

## Come funziona

1. L'app chiama `https://hacker-news.firebaseio.com/v0/newstories.json` e ottiene circa 500 ID.
2. Prende i primi 10 ID e per ognuno chiama `https://hacker-news.firebaseio.com/v0/item/{id}.json`.
3. Quando si clicca *Carica altre notizie* prende i 10 ID successivi e ripete il punto 2.

## Struttura del progetto

```
├── index.html                     → pagina delle notizie
├── privacy.html                   → privacy e cookie policy
├── css/style.css
├── img/
├── js/
│   ├── api/hackerNewsService.js   → chiamate alle API (axios)
│   ├── newsManager.js             → gestione delle news: ID, "Load more", elenco e ricerca
│   ├── ui.js                      → creazione degli elementi nella pagina
│   ├── utils/
│   │   ├── date.js                → formattazione delle date
│   │   ├── links.js               → link e sito di provenienza
│   │   ├── popularity.js          → regola dell'etichetta Popolare
│   │   └── text.js                → titolo, singolare e plurale
│   └── main.js                    → avvio dell'app e collegamento degli eventi
└── tests/                         → test con Vitest
```

## Design pattern

Ho usato un **Service** (`HackerNewsService`): è l'unica classe che sa come chiamare le API.

`NewsManager` riceve il service nel costruttore e la parte grafica (`ui.js`) non fa mai chiamate HTTP.

In questo modo nei test posso passare un service finto e provare la logica senza internet.

## Tecnologie

- JavaScript ES6+ (classi, moduli, async/await)
- [Vite](https://vitejs.dev/) per il server di sviluppo e la build
- [Vitest](https://vitest.dev/) per i test
- [Axios](https://axios-http.com/) per le chiamate HTTP
- [Lodash](https://lodash.com/) (solo `lodash/get`) per leggere i dati delle news
- GitHub Pages + GitHub Actions per il deploy

## Avviare il progetto in locale

```bash
npm install
npm run dev
```

Altri comandi:

```bash
npm test        # esegue i test
npm run build   # crea la versione di produzione nella cartella dist
```
