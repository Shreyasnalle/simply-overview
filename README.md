# Simply

Simply is a browser extension and web app that turns a YouTube video into something you can ask questions. Switching tabs, pasting context into an LLM and then asking is tiring for a long educational video. Simply reads the video while you watch and answers from it, without leaving the tab.

> **This repository is an overview of Simply: architecture, diagrams and screenshots.** The source code lives in a private repository. The folder map below mirrors the real project so you can see how it is organised.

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

- **Captures the video.** The extension sends captions, title, channel and description to the backend. While the video plays it also sends frames when the picture changes, so on-screen text (code, slides, formulas) can be read.
- **Answers from the video**, with timestamps.
- **Answers about the video itself**: who made it, how long it is, what it covers.
- **Searches the web** when the video's subject needs background the video does not give.
- **Shows live status** while it works.
- **Suggests three follow-up questions** that you can click to send.
- **Stays on the video.** Unrelated requests get a short, polite decline.

## How it works

### 1. Ingestion

```mermaid
flowchart LR
    YT[YouTube tab] -->|captions and metadata| C[Captions endpoint]
    YT -->|frames| F[Frame endpoint]
    C --> CL[Clean] --> CR[Correct mis-heard terms] --> CH[Chunk] --> EM[Embed] --> DB[(Postgres + pgvector)]
    F --> VL[Vision model reads screen text] --> DB
```

Captions are cleaned, corrected by an LLM using the video's title and description, split into short time-window chunks and embedded. Text read from frames is merged into the chunk covering that moment. Details in [docs/ingestion.md](docs/ingestion.md).

### 2. Answering (agentic RAG)

```mermaid
flowchart TD
    Q[Question] --> A[Agent]
    A <--> T1[search video]
    A <--> T2[read a section]
    A <--> T3[video overview]
    A <--> T4[web search]
    A --> D[Draft answer]
    D --> G{Guardrail}
    G -->|allowed| F[Three follow-up questions]
    G -->|out of scope| R[Polite decline written for this video]
    G -->|leak or empty draft| S[Fixed safe sentence]
    F --> U[Answer to user]
    R --> U
    S --> U
```

The model decides which tools to call and what to say. The Python around it decides what the model may see, how many steps it may take and what the user is shown. Details in [docs/answering.md](docs/answering.md).

## Folder map

```
simply/
├── backend/                  FastAPI service
│   ├── answering/            Agentic RAG: agent, tools, guardrail, follow-ups, status
│   └── context_awarness/     Ingestion: parsing, correction, chunking, frames, storage, auth
├── chrome-extension/         Manifest V3 extension: capture, frame gating, popup
├── frontend/                 Next.js website: landing, ask, sign-in, docs pages
└── assets/                   Diagrams and screenshots
```

Each main folder in this repository has a short README describing what lives there in the private project.

## Tech stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Extension:** JavaScript, HTML, CSS, Manifest V3
- **Backend:** Python, FastAPI, LangChain
- **Database:** Supabase (PostgreSQL with `pgvector`)
- **Models:** Groq-hosted open models for text and for reading frames
- **Embeddings:** `BAAI/bge-small-en-v1.5` run locally with `fastembed`
- **Web search:** Firecrawl

## Where it is going

The long-term design routes each video by type (long or short lectures, math-heavy videos, live streams) to a different retrieval path, with a corrective check on whether the retrieved context is enough to answer.

![Long-term design](assets/design-roadmap.png)

Live streams, math-specific retrieval, voice and document export are planned, not built.

## License

All rights reserved. See [LICENSE](LICENSE).
