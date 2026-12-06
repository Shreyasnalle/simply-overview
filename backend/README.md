# backend

A FastAPI service with two halves:

- [`context_awarness/`](context_awarness/README.md) takes in a video: parses captions, corrects them, chunks and embeds them, reads frames, and stores everything.
- [`answering/`](answering/README.md) answers questions about a stored video with an agent, a guardrail and follow-up questions.

## Public API

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/captions` | Ingest captions and metadata |
| `POST` | `/api/frame-update` | Ingest one video frame |
| `POST` | `/api/answer/stream` | Ask; streams status events, then the answer |
| `POST` | `/api/answer` | Ask; returns one JSON reply |
| `POST` | `/api/auth/google` | Sign in with Google |
| `GET` | `/health` | Health check |

The source for this folder is private.
