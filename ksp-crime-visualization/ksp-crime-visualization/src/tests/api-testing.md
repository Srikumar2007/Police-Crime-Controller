# API Testing — KSP Crime Visualization Module

Owner: Naviya (Visualization + Testing + Documentation Lead)

This document defines the test plan for every endpoint the visualization
layer consumes. It's written to be run manually against the FastAPI
backend (via Postman/curl) or wired into an automated suite (pytest +
httpx, or Vitest + msw on the frontend) once the Backend Developer's
routes are live.

## Scope

All endpoints live under the base URL configured in `VITE_API_BASE_URL`
(default `http://localhost:8000/api`).

| # | Endpoint | Method | Consumed by |
|---|----------|--------|-------------|
| 1 | `/crime/statistics` | GET | `StatCard` (Dashboard KPIs) |
| 2 | `/crime/trends` | GET | `CrimeTrendChart` |
| 3 | `/crime/categories` | GET | `CrimeCategoryPie` |
| 4 | `/crime/areas` | GET | `AreaCrimeBar` |
| 5 | `/crime/timeline` | GET | `CrimeTimeline` |
| 6 | `/crime/hotspots` | GET | `CrimeHeatMap` |
| 7 | `/crime/filter` | GET | `FilterBar` results |
| 8 | `/police-stations` | GET | `FilterBar` dropdown |
| 9 | `/auth/login` | POST | Login screen |

## 1. Request format

Every read endpoint accepts these optional query params, forwarded
verbatim by `FilterBar`:

```
type          e.g. "Robbery"
area          e.g. "Bangalore East"
policeStation e.g. "Whitefield PS"
dateFrom      ISO date, e.g. "2026-01-01"
dateTo        ISO date, e.g. "2026-06-30"
```

Example:

```
GET /api/crime/trends?area=Bangalore%20East&dateFrom=2026-01-01
Authorization: Bearer <token>
```

## 2. Response validation checklist

For each endpoint, confirm:

- [ ] HTTP 200 on a valid request with no filters
- [ ] HTTP 200 on a valid request with every filter combination
- [ ] Response body matches the expected shape below
- [ ] Numeric fields are numbers, not strings (`count: 1200`, not `"1200"`)
- [ ] Empty result sets return `[]` or `{}` — never `null` — so the
      frontend can distinguish "no data" from "request failed"
- [ ] Dates are ISO 8601
- [ ] Pagination (if added later) does not break existing chart contracts

### Expected shapes

```json
// GET /crime/statistics
{ "totalCrimes": 50000, "solvedCases": 32000, "pendingCases": 18000, "highRiskAreas": 15 }

// GET /crime/trends
[{ "month": "January", "count": 1200 }]

// GET /crime/categories
[{ "name": "Robbery", "value": 450 }]

// GET /crime/areas
[{ "area": "Bangalore East", "count": 300 }]

// GET /crime/timeline
[{ "period": "Morning", "count": 220 }]

// GET /crime/hotspots
[{ "latitude": 12.9716, "longitude": 77.5946, "intensity": 80 }]
```

## 3. Error scenarios

| Scenario | Expected backend behavior | Expected frontend behavior |
|---|---|---|
| Backend offline | Connection refused / timeout | `ErrorState` renders with retry button; no chart is drawn |
| 401 Unauthorized | `{ "detail": "..." }`, HTTP 401 | Redirect to login; token cleared from `localStorage` |
| 500 Internal Server Error | HTTP 500 | `ErrorState` shows a generic message; no stack trace exposed |
| Malformed filter (bad date) | HTTP 422 with validation detail | `ErrorState` surfaces the `detail` message |
| Empty result set | HTTP 200, `[]` | Panel shows "No records for this filter" rather than a blank chart |
| Slow network (>15s) | N/A | Axios client times out (`timeout: 15000`) and shows `ErrorState` |

## 4. Manual test log template

| Date | Endpoint | Params | Status | Notes |
|---|---|---|---|---|
|  |  |  |  |  |

## 5. Regression checklist before each demo

- [ ] All 6 chart/map endpoints return live data end-to-end
- [ ] Filters correctly narrow every panel simultaneously
- [ ] No component falls back to hardcoded values when a call fails
- [ ] Auth token expiry is handled without a blank screen
