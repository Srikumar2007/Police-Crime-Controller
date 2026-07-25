# UI Testing — KSP Crime Visualization Module

Owner: Naviya (Visualization + Testing + Documentation Lead)

Manual QA checklist for the dashboard console. Run this pass before every
demo and after any change to `components/` or `pages/Dashboard.jsx`.

## 1. Dashboard load

- [ ] On first load, all four KPI cards show a loading state, then
      populate from `/api/crime/statistics`
- [ ] If the API call fails, KPI cards are replaced by `ErrorState` with
      a working "Retry request" button
- [ ] `DashboardHeader` solve-rate line only appears once `stats` is loaded
- [ ] Layout renders without horizontal scroll at 1920px, 1440px, and
      1280px widths

## 2. Chart loading behavior

For each of `CrimeTrendChart`, `CrimeCategoryPie`, `AreaCrimeBar`,
`CrimeTimeline`, `CrimeHeatMap`:

- [ ] Shows `<Loader />` while the request is pending
- [ ] Shows the chart once data arrives, animating in smoothly
- [ ] Shows `ErrorState` (not a blank panel, not fake data) on failure
- [ ] Shows an empty-state message when the API returns `[]`
- [ ] Tooltip values match the underlying data point exactly
- [ ] Chart re-renders correctly when filters change (no stale data
      lingering from the previous filter set)

## 3. Responsive testing

Test at three breakpoints: mobile (375px), tablet (768px), desktop (1440px).

| Element | Mobile | Tablet | Desktop |
|---|---|---|---|
| Sidebar | Off-canvas, opens via hamburger | Off-canvas | Persistent, always visible |
| KPI cards | 2-column grid | 2-column grid | 4-column grid |
| Trend + Category charts | Stacked | Stacked | Side-by-side |
| Area bar + Timeline | Stacked | Stacked | Side-by-side |
| Heatmap | Full width, 380px height | Full width | Full width, 380px height |
| Filter bar | Stacked fields | 2-column grid | 5-column grid |

- [ ] No element overflows its container at any breakpoint
- [ ] Tap targets (buttons, nav links) are at least 40x40px on mobile
- [ ] Sidebar scrim closes the menu when tapped outside

## 4. Filter testing

- [ ] Changing "Crime Type" and clicking Apply updates all six panels
- [ ] Combining Area + Police Station + date range narrows results
      consistently across every panel
- [ ] "Reset" clears all fields and reloads unfiltered data
- [ ] Invalid date range (To earlier than From) is handled gracefully by
      the backend's 422 response and surfaced via `ErrorState`
- [ ] Rapid successive filter changes don't cause race conditions where
      an older, slower response overwrites a newer one (verify request
      order in Network tab)

## 5. Map-specific testing

- [ ] Heatmap centers on the first returned hotspot, not a hardcoded city
- [ ] Zoom and pan controls work on both desktop (scroll) and mobile
      (pinch)
- [ ] Marker popups show the correct intensity and coordinates for the
      clicked point
- [ ] Map legend (Low/Medium/High) colors match the actual heat gradient

## 6. Accessibility pass

- [ ] Every interactive element reachable via Tab key in logical order
- [ ] Visible focus ring on buttons, links, and form fields
- [ ] Loader and ErrorState use `role="status"` / are announced by
      screen readers
- [ ] Color is never the only signal (high-risk bars/areas also carry a
      text or icon cue)
- [ ] `prefers-reduced-motion` disables spinner/chart animations

## 7. Cross-browser

- [ ] Chrome, Edge, Firefox — desktop
- [ ] Chrome (Android), Safari (iOS) — mobile
- [ ] Leaflet tiles and heat layer render correctly in all of the above

## Bug log template

| Date | Screen | Steps to reproduce | Expected | Actual | Severity |
|---|---|---|---|---|---|
|  |  |  |  |  |  |
