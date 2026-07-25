# KSP Crime Intelligence — Visualization Console

Visualization, testing, and documentation module for **"Intelligent
Conversational AI for KSP Crime Database"** — a Zoho-level hackathon
project building an AI-powered crime intelligence platform for the
Karnataka State Police (KSP).

## Project overview

The full platform lets officers and analysts query crime data
conversationally and see the results as live analytics: trends,
hotspots, category breakdowns, and predictive insights. It's built by a
5-person team, each owning one layer:

| Role | Owns |
|---|---|
| Frontend Developer | Login, dashboard shell, sidebar, crime/criminal detail pages, chatbot screen, map page |
| Backend Developer | Crime database schema, FastAPI APIs, auth, search & filtering |
| AI/ML Developer | Crime prediction, hotspot detection, network analysis, trend/weapon/gender analysis, explainable AI |
| AI Chatbot Developer | Natural-language query parsing, conversational interface, DB querying |
| **Visualization + Testing + Documentation (this repo)** | Dashboard visualizations, maps, API/UI/AI test plans, docs |

## Problem statement

Crime data sitting in a relational database is hard for a working officer
to act on quickly. This platform turns that data into a conversational,
visual tool: ask a question in plain English, see the answer as a chart,
a map, or a number — grounded in the real KSP crime database, not
static mockups.

## My role

This module is the **visualization, QA, and documentation layer**. It:

- Renders every chart and map exclusively from live backend responses
- Never hardcodes crime counts, categories, months, areas, or
  coordinates — see [`src/services/api.js`](src/services/api.js) and
  [`src/hooks/useCrimeData.js`](src/hooks/useCrimeData.js)
- Shows explicit loading and error states instead of fabricated data
  when an API is unavailable
- Documents API, UI, and AI-integration test plans for the whole team
  (see [`src/tests/`](src/tests))

## Features

- **KPI dashboard** — total crimes, solved cases, pending cases,
  high-risk areas (`GET /api/crime/statistics`)
- **Crime trend line chart** — monthly growth pattern (`GET /api/crime/trends`)
- **Crime category pie chart** — distribution by type (`GET /api/crime/categories`)
- **Area-wise bar chart** — district comparison, highest area flagged in
  alert red (`GET /api/crime/areas`)
- **Crime timeline** — Morning/Afternoon/Evening/Night breakdown, radar
  view (`GET /api/crime/timeline`)
- **Crime hotspot heatmap** — React Leaflet + `leaflet.heat`, dynamic
  markers with popups (`GET /api/crime/hotspots`)
- **Filter bar** — crime type, date range, district/area, police
  station, applied across every panel (`GET /api/crime/filter`)
- **Dark "case-file" dashboard theme** — see Design notes below
- **Loading & error states everywhere** — no panel ever silently shows
  fake numbers

## Architecture

```
KSP Crime Database (PostgreSQL / MySQL / Zoho Catalyst)
        ↓
FastAPI Backend  (Backend Developer)
        ↓
REST APIs
        ↓
Axios          (src/services/api.js)
        ↓
React State    (src/hooks/useCrimeData.js)
        ↓
Charts / Maps / Dashboard   (src/components, src/pages)
```

Every chart component follows the same pattern: call `useCrimeData` with
the matching fetcher from `services/api.js` → render `<Loader />` while
pending → render `<ErrorState />` on failure or empty data → render the
chart only once real data has arrived.

## Design notes

The console uses a **"case-file dossier"** visual language rather than a
generic dark-dashboard template: a deep navy background, brass/badge
gold as the primary accent, muted alert-red reserved for high-risk
signals, and a signature "case tab" die-cut label repeated on every
panel (see `.case-tab` in `src/index.css`). Typography pairs Oswald
(headers, authoritative/official feel) with Inter (body) and JetBrains
Mono (coordinates, counts, timestamps).

## Tech stack

- **Frontend:** React 18 + Vite, JavaScript, Tailwind CSS
- **Visualization:** Recharts, React Leaflet, `leaflet.heat`
- **HTTP:** Axios
- **Routing:** React Router

## Project structure

```
ksp-crime-visualization/
├── src/
│   ├── components/
│   │   ├── Layout/       Navbar.jsx, Sidebar.jsx
│   │   ├── Dashboard/    StatCard.jsx, DashboardHeader.jsx
│   │   ├── Charts/       CrimeTrendChart, CrimeCategoryPie, AreaCrimeBar, CrimeTimeline
│   │   ├── Map/          CrimeHeatMap.jsx
│   │   ├── Filters/      FilterBar.jsx
│   │   └── Common/       Loader.jsx, ErrorState.jsx
│   ├── pages/            Dashboard.jsx, ModulePlaceholder.jsx
│   ├── services/         api.js
│   ├── hooks/            useCrimeData.js
│   ├── utils/            formatData.js
│   ├── tests/            api-testing.md, ui-testing.md, ai-testing.md
│   ├── App.jsx, main.jsx, index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Installation

```bash
git clone <this-repo>
cd ksp-crime-visualization
npm install
cp .env.example .env     # point VITE_API_BASE_URL at your FastAPI backend
npm run dev
```

The app runs at `http://localhost:5173` and expects the FastAPI backend
at `http://localhost:8000/api` (configurable via `.env`). `vite.config.js`
also proxies `/api` during development.

## API integration details

All endpoints are defined once in `src/services/api.js` and consumed
through `useCrimeData`. See [`src/tests/api-testing.md`](src/tests/api-testing.md)
for full request/response contracts, including:

- `GET /api/crime/statistics`
- `GET /api/crime/trends`
- `GET /api/crime/categories`
- `GET /api/crime/areas`
- `GET /api/crime/timeline`
- `GET /api/crime/hotspots`
- `GET /api/crime/filter`
- `GET /api/police-stations`
- `POST /api/auth/login`

If the backend is unreachable, every panel degrades to `ErrorState` with
a retry button — the console never substitutes hardcoded values.

## Testing

Three test plans live in `src/tests/`:

- `api-testing.md` — endpoint contracts, error scenarios, regression checklist
- `ui-testing.md` — load states, responsive behavior, filters, accessibility
- `ai-testing.md` — how chatbot queries should drive dashboard updates,
  with three worked example queries

## Screenshots

_Add screenshots of the running dashboard here once connected to the live
backend (KPI row, trend/category charts, area bar + timeline, and the
hotspot heatmap)._

## Future improvements

- Predictive overlay on the heatmap once the AI/ML `Crime Prediction`
  module exposes an endpoint
- Explainable-AI panel surfacing feature importance behind a prediction
- Criminal network graph view (D3/force-directed) once backend supports
  relationship data
- Export dashboard views to PDF for case briefings
- Role-based views (constable vs. station house officer vs. analyst)
