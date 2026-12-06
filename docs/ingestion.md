# Ingestion

How a YouTube video becomes something Simply can search.

## Two inputs

The extension sends two kinds of data while a video is open:

1. **Captions and metadata** once per video: the caption track, title, channel and description.
2. **Frames** while the video plays, only when the picture has changed enough to matter (a new slide, new code on screen). Frames that look the same as the last one are never sent.

## Captions path

```mermaid
flowchart LR
    R[Raw captions + metadata] --> P[Parse and validate]
    P --> C[Correct mis-heard terms]
    C --> K[Chunk]
    K --> E[Embed]
    E --> S[(Store)]
```

1. **Parse and validate.** Caption formats from YouTube are normalised into timed lines. Noise such as `[Music]` is dropped. Chapters are read from the description.
2. **Correct mis-heard terms.** Auto-generated captions get technical words wrong ("sequel" for SQL, "course" for CORS). An LLM fixes them using the title, description and surrounding lines as context.
3. **Chunk.** Speech is grouped into short time windows. When the video has chapters, windows restart at each chapter and every chapter also gets a parent chunk, so retrieval can work at two levels.
4. **Embed.** Each small chunk is turned into a vector locally, with no external embedding service.
5. **Store.** Chunks and vectors go into Postgres with `pgvector`.

## Frames path

```mermaid
flowchart LR
    F[Frame] --> V[Vision model reads screen text]
    V --> M{Anything new?}
    M -->|no| X[Discard]
    M -->|yes| S[Store frame text]
    S --> R[Rebuild the chunk for that moment]
    R --> E[Re-embed]
```

The vision model transcribes slide text, code and labels. Text that adds nothing to what the chunk already holds is discarded. New text is stored with its timestamp and the chunk covering that moment is rebuilt from the speech plus everything seen on screen, then embedded again.

If a frame arrives before the captions have been processed, its text is kept and attached once the chunks exist.

## Sharing and expiry

A video is processed once and shared by everyone who asks about it. It is removed after a few hours without use, so the database holds only videos that are currently being watched.

## Where this lives

Backend folder: [`backend/context_awarness/`](../backend/context_awarness/README.md). Browser side: [`chrome-extension/`](../chrome-extension/README.md).
