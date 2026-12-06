# Simply

Ask questions about any YouTube video — right from the tab you're watching it in.

Simply is a browser extension and web app that turns a YouTube video into something you can ask questions. Switching tabs, pasting context into an LLM and then asking is tiring for a long educational video. Simply reads the video while you watch and answers from it, without leaving the tab.

> **This repository is an overview of Simply.** The source code lives in a private repository.

## Screenshots

### Website

![Simply landing page](assets/screenshots/landing.jpg)

### Ask a video from the website

![An answer with timestamps and follow-up questions](assets/screenshots/ask.jpg)

### Sign in

![Sign-in page](assets/screenshots/login.jpg)

### Extension popup

<img src="assets/screenshots/extension-popup.jpg" alt="Simply extension popup with an answer and follow-up questions" width="360">

> The answers shown come from a short sample lesson stored in a local test database.

## What it does today

- **Captures the video.** Captions and metadata are picked up while you watch, along with on-screen text such as code, slides and formulas.
- **Answers from the video**, with timestamps.
- **Answers about the video itself**: who made it, how long it is, what it covers.
- **Searches the web** when the video's subject needs background the video does not give.
- **Suggests three follow-up questions** that you can click to send.
- **Stays on the video.** Unrelated requests get a short, polite decline.

## Folder map

```
simply/
├── backend/             Python service
├── chrome-extension/    Browser extension
├── frontend/            Website
└── assets/              Screenshots
```

## What is published here

| Folder | What you'll find |
| --- | --- |
| `frontend/` | The real presentational components of the website: layout frames, animations, shader buttons, backgrounds and design tokens |
| `backend/` | A generic FastAPI starter. The service itself is private |
| `chrome-extension/` | A generic Manifest V3 starter. The extension itself is private |

Anything that carries how Simply actually works — the ingestion pipeline, the answering agent, the caption capture and frame gating, the database schema and the API contract — stays private.

## Tech stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Extension:** JavaScript, HTML, CSS, Manifest V3
- **Backend:** Python, FastAPI
- **Database:** Supabase (PostgreSQL)

The frontend components are real files from the site. The backend and extension files are generic starters, not the project's code.

## License

All rights reserved. See [LICENSE](LICENSE).
