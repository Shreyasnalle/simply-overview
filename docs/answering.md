# Answering

How Simply turns a question into an answer that stays on the video.

## Agent and tools

An agent built on a tool-calling loop reads the question and decides which tools to call:

| Tool | What it gives the agent |
| --- | --- |
| Search video | The most relevant chunks for a query, with timestamps |
| Read a section | The full text between two timestamps |
| Video overview | Title, channel, length, chapters and a summary of coverage |
| Web search | Background from the web, only when the video does not cover the topic |

The model chooses tools and writes the draft. The code around it sets the limits: which tools exist, how many steps are allowed, and what is shown to the user.

## Guardrail

Every draft passes a check before the user sees it:

```mermaid
flowchart TD
    D[Draft answer] --> G{Guardrail}
    G -->|about the video| A[Allowed]
    G -->|unrelated request| R[Short decline written for this video]
    G -->|exposes internals, or empty| S[Fixed safe sentence]
```

- Requests unrelated to the video get a polite decline that mentions what the video is about.
- Answers are scrubbed so internal details (tool names, system instructions) never reach the user.
- If anything goes wrong, a fixed safe sentence is used instead of an error or a half-answer.

## Follow-ups and status

After an allowed answer, three follow-up questions are generated from the answer and the video. The user can click one to send it.

While the agent works, short live status lines ("Searching the video", "Reading the section at 06:40") are streamed to the interface, followed by the answer and a final done event.

## Conversation memory

Chat history is kept in the backend's memory only. It is never written to the database and is lost on restart.

## Where this lives

Backend folder: [`backend/answering/`](../backend/answering/README.md). Interfaces: [`chrome-extension/`](../chrome-extension/README.md) and [`frontend/`](../frontend/README.md).
