# context_awarness

Everything that happens between "the extension sent data" and "the video is searchable". See [docs/ingestion.md](../../docs/ingestion.md) for the flow. The folder name keeps the project's original spelling.

| Folder | Job |
| --- | --- |
| `extraction/` | Reads the video URL, description (including chapters) and raw caption formats |
| `validation_transformation/` | Cleans captions into timed lines and fills in durations and chapter ends |
| `caption_correction/` | Fixes mis-heard technical terms with an LLM, using the video's own context |
| `chunking/` | Groups speech into time windows, with chapter parents |
| `frame_extraction/` | Reads text from a frame with a vision model |
| `visual/` | Merges screen text into the chunk for that moment |
| `ingestion/` | The pipeline that runs these steps in order |
| `storage/` | Database access and numbered migrations |
| `auth/` | Google sign-in verification and user records |

`embeddings` turns text into vectors locally.
