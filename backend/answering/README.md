# answering

Agentic RAG: turns a question about a stored video into a grounded answer. See [docs/answering.md](../../docs/answering.md) for the flow.

| Folder | Job |
| --- | --- |
| `brain/` | The tool-calling agent loop, its prompts, model setup and chat history |
| `retrieval/` | The video tools: search, read a section, overview |
| `websearch/` | Web search tool, used only when the video falls short |
| `guardrail/` | Scope check, removal of internal details, polite decline |
| `followup/` | Generates three next questions |
| `status/` | Live status lines streamed while the agent works |

Top-level modules define the answer endpoints, request and response types, configuration, and the service that runs agent, guardrail and follow-ups in order.
