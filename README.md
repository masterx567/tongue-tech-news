# Tongue Tech News

Web app che porta le ultime notizie del mondo tech direttamente sullo smartphone, in linea con la mission di **Tongue**: informazione rapida, chiara e pratica. I dati arrivano dalle [API ufficiali di Hacker News](https://github.com/HackerNews/API).

## 🔗 Demo online

**👉 [Prova l'app](https://masterx567.github.io/tongue-tech-news/)**

![Screenshot dell'app](img/screenshot.png)

## Funzionalità

- All'avvio mostra le **10 news più recenti** (titolo, link, data di pubblicazione).
- Pulsante **Load more** per caricare le 10 successive.
- Gestione errori di rete e stato di caricamento.
- Layout responsive, mobile first.

## Come funziona

1. `GET /v0/newstories.json` → lista di ~500 ID (richiesta una sola volta).
2. Per i 10 ID della pagina corrente: `GET /v0/item/{id}.json` in parallelo (`Promise.all`).
3. Ogni click su *Load more* avanza il cursore di 10 ID e ripete il punto 2.

## Architettura e design pattern

Pattern **Service Layer + Dependency Injection**: la logica API è separata dalla UI.

| File | Responsabilità |
|---|---|
| `js/api/hnService.js` | Unico punto di contatto con Hacker News. Riceve il `fetch` come dipendenza → testabile senza rete. |
| `js/newsFeed.js` | Stato della paginazione (lista ID + cursore). Riceve il service come dipendenza. |
| `js/utils/format.js` | Funzioni pure: normalizzazione dati, formattazione date, hostname. |
| `js/ui/render.js` | Creazione del DOM (usa `textContent`, niente XSS). |
| `js/main.js` | Collega tutto: eventi, stato di caricamento, errori. |

```
├── index.html
├── css/style.css
├── js/
│   ├── main.js
│   ├── newsFeed.js
│   ├── api/hnService.js
│   ├── ui/render.js
│   └── utils/format.js
├── img/
└── tests/
```

## Tecnologie

- JavaScript ES6+ (ES modules)
- [Vite](https://vitejs.dev/) – dev server e build
- [Vitest](https://vitest.dev/) + jsdom – test
- GitHub Pages + GitHub Actions – test e deploy automatici a ogni push

## Avvio in locale

```bash
npm install
npm run dev      # server di sviluppo
npm test         # test automatici
npm run build    # build di produzione in dist/
```

## Test

Unit test su formattazione dati, service API (fetch mockato), paginazione (10 per pagina, fine lista, item nulli scartati) e rendering DOM.
