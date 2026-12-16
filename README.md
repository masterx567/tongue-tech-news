# Tongue Tech News

Web app che mostra le ultime notizie del mondo tech prese da [Hacker News](https://github.com/HackerNews/API). L'ho realizzata per il progetto JavaScript Avanzato di start2impact, immaginando di lavorare nel team di **Tongue**, che porta l'informazione sugli smartphone in modo rapido e chiaro.

## 🔗 Demo online

**👉 [Prova l'app](https://masterx567.github.io/tongue-tech-news/)**

![Screenshot dell'app](img/screenshot.png)

## Cosa fa

- All'avvio mostra le **10 news più recenti** con titolo, link e data di pubblicazione.
- Il pulsante **Load more** carica le 10 news successive e un contatore dice quante ne hai viste.
- Tutta la card è cliccabile; sotto il titolo ci sono il sito di provenienza e da quanto tempo è uscita ("5 min fa").
- Su telefono il pulsante è largo, per premerlo facilmente col pollice.
- Se c'è un problema di rete compare un messaggio di errore.

## Come funziona

1. L'app chiama `https://hacker-news.firebaseio.com/v0/newstories.json` e ottiene circa 500 ID.
2. Prende i primi 10 ID e per ognuno chiama `https://hacker-news.firebaseio.com/v0/item/{id}.json`.
3. Quando si clicca *Load more* prende i 10 ID successivi e ripete il punto 2.

## Struttura del progetto

```
├── index.html
├── css/style.css
├── img/
├── js/
│   ├── api/hackerNewsService.js   → chiamate alle API (axios)
│   ├── newsManager.js             → gestione degli ID e del "Load more"
│   ├── ui.js                      → creazione degli elementi nella pagina
│   ├── utils.js                   → formattazione data e link (lodash)
│   └── main.js                    → avvio dell'app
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
- [Lodash](https://lodash.com/) (`_.get`) per leggere i dati delle news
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

## Note sulla UX

Per l'interfaccia ho seguito alcuni principi presi dai video di UX di Breccia:
- **una sola azione per ogni cosa**: la card intera apre la news, senza pulsanti in più;
- **gerarchia**: il titolo è la cosa più grande, fonte e data sono piccole sotto;
- **dati tradotti in parole**: "5 min fa" accanto alla data completa;
- **contrasto leggibile**: il pulsante usa un rosso più scuro, così il testo bianco si legge bene;
- **zona del pollice**: su telefono il pulsante occupa tutta la larghezza.
