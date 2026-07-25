# AI Chatbot Integration Testing — KSP Crime Visualization Module

Owner: Naviya (Visualization + Testing + Documentation Lead)
Coordinates with: AI Chatbot Developer, AI/ML Developer

The chatbot itself is built by the AI Chatbot Developer. This document
covers how a chatbot query should propagate into the visualization
console — i.e. the contract between "AI answers a question" and
"dashboard updates to show the answer" — plus the test cases used to
verify that contract during integration.

## Expected integration flow

```
Officer types a natural-language query
        ↓
AI Chatbot Developer's NLU layer parses intent + entities
        ↓
Backend resolves intent into a crime/{trends|areas|hotspots|...} call
        ↓
Chatbot returns { answerText, chartUpdate }
        ↓
Visualization console applies chartUpdate to the relevant panel
   (same filters object used by FilterBar) and re-renders
```

`chartUpdate` should map onto the same filter shape the dashboard
already understands: `{ type, area, policeStation, dateFrom, dateTo }`,
plus a `focusPanel` hint (`"trend" | "categories" | "areas" | "timeline"
| "hotspots"`) telling the console which panel to scroll to / highlight.

## Test cases

### Test Query 1

**Query:** "Show robbery hotspots in Bengaluru"

**Expected:**
- AI response text acknowledges the query in plain language
- Filters resolve to `{ type: "Robbery", area: "Bengaluru" }`
- `CrimeHeatMap` re-fetches `/api/crime/hotspots` with those filters
- Map re-centers on the returned Bengaluru points and highlights them
- No fallback to sample/dummy coordinates if the AI/backend can't resolve
  "Bengaluru" — should surface an `ErrorState` asking for a more specific
  area instead

### Test Query 2

**Query:** "Show crimes after 10 PM"

**Expected:**
- AI maps "after 10 PM" to a time-of-day bucket (Night, per
  `utils/formatData.js:hourToBucket`)
- `CrimeTimeline` panel is focused and highlights the Night segment
- If the backend timeline endpoint doesn't support hour-level filtering
  yet, the chatbot should say so plainly rather than the dashboard
  silently showing unfiltered data

### Test Query 3

**Query:** "Which area has highest crime risk?"

**Expected:**
- AI response names the top area from live data (not a canned answer)
- `AreaCrimeBar` panel is focused; the highest bar is already styled in
  alert red (see `intensityToColor` / bar `Cell` logic) so the visual
  matches the chatbot's text answer
- Response text and chart value agree exactly (same number)

## Validation checklist per query

- [ ] Chatbot's stated numbers match what the corresponding chart
      displays after the update — no drift between text and visualization
- [ ] Query correctly maps to `focusPanel` and scrolls/highlights it
- [ ] Ambiguous queries (e.g. "crime near me" with no location context)
      prompt a clarifying question instead of guessing
- [ ] Queries with no matching data show "no results" in both the chat
      reply and the dashboard panel — never fabricated numbers on either
      side
- [ ] Response time from query submit to dashboard update is under ~3s
      for a good demo experience; log any that exceed this

## Test log template

| Date | Query | AI answer | Panel updated correctly? | Numbers matched? | Notes |
|---|---|---|---|---|---|
|  |  |  |  |  |  |
