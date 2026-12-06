# Data model

PostgreSQL (Supabase) with `pgvector`. Only `users` is permanent; everything about a video is temporary.

```mermaid
erDiagram
    videos ||--o{ chunks : has
    videos ||--o{ embeddings : has
    videos ||--o{ frames : has
    chunks ||--o{ embeddings : "searched by"
    chunks |o--o{ chunks : "chapter parent"

    users {
        uuid id PK
        text google_sub UK
        text email
        timestamptz created_at
    }
    videos {
        text video_id PK
        text channel_name
        text title
        float total_duration
        text status "pending, ready or failed"
        timestamptz expires_at
    }
    chunks {
        text chunk_id PK
        text video_id FK
        text level "chapter or small"
        text parent_id FK
        text chapter_name
        float start_s
        float end_s
        text audio_text
        text visual_text
        text final_text
        smallint vlm_tier "1 captions, 2 with screen text"
    }
    embeddings {
        text chunk_id PK, FK
        smallint part PK "0 speech, 1+ screen text"
        vector embedding "384 dimensions"
    }
    frames {
        bigint id PK
        text video_id FK
        float at_s
        text text
    }
```

The diagram shows the main columns only.

## Design notes

- **Two chunk levels.** `chapter` chunks hold a whole chapter; `small` chunks are the short windows that get embedded and searched.
- **Three text fields.** `audio_text` is what was said, `visual_text` is what was on screen, `final_text` is the merged text that answers are built from.
- **Embedding parts.** Part 0 is the speech vector. Parts 1 and up cover on-screen text, so a question about a slide can match the slide itself.
- **Cascading deletes.** Removing a video removes its chunks, embeddings and frames.
- **Automatic expiry.** Videos not used for a few hours are deleted on a schedule.
- **No public access.** Row-Level Security is on with no policies, so the database's public REST API cannot read these tables. Only the backend connects.
- **Migrations.** Schema changes are numbered SQL files applied in order and tracked in the database, never edited once applied.
