# KSP Crime Intelligence — Datathon 2026

Intelligent Conversational AI for the KSP Crime Database — hackathon
project (Praveen Kumar, Pritika, Srikumar, Vijayraj, Naviya).

## Folder structure

```
ksp-crime-intelligence/
├── frontend/     Static interactive prototype (open frontend/index.html directly — no build step)
├── backend/      Real FastAPI code, not yet connected to a live database
└── README.md     This file
```

## Current state, honestly

| Piece | Status |
|---|---|
| `frontend/index.html` | **Working demo.** Standalone HTML/JS/CSS, synthetic data, tested logic (chatbot, search, map, dashboard all verified). |
| `backend/app/routes/search.py` | Real query-shape written and commented out, pending a live DB. |
| `backend/app/routes/chatbot_rag.py` | Real topic-gate + retrieval + LLM-prompt pattern written and commented out, pending a live DB + LLM client. |
| `backend/app/models.py` | SQLAlchemy models mapped from the ER diagram — unverified against an actual running database. |
| Real React frontend (`ksp-crime-visualization`, per earlier uploads) | Separate project, not included here — see `frontend/README.md` for how this prototype relates to it. |
| Live database | Does not exist yet in this project. Nothing here has touched real case data. |

## Quick start (prototype only)
Open `frontend/index.html` in any browser. No install, no server.

## Quick start (backend, once a database exists)
See `backend/README.md`.

## Known open items to resolve as a team
- No Weapon/Evidence table in the ER schema (search.py and models.py both flag this).
- Two different backend stacks were shared earlier in this project's history
  (SQLite + LangChain/Ollama vs. MySQL + JWT) — pick one canonical backend
  before continuing, this repo assumes PostgreSQL per the ER diagram doc.
- Decide whether the real frontend team builds against this prototype's
  logic (recommended — it's tested) or starts from scratch.
