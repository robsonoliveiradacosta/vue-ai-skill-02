Build a responsive single-page weather application in this Vue 3 + Vite + TypeScript repository.

## Goal
Create a polished weather dashboard that lets users search for a city or region and quickly understand current conditions plus a short forecast. The interface should feel clean, practical, and fast on both mobile and desktop.

## Technical Context
- Use Vue 3 with the Composition API and `<script setup lang="ts">`.
- Keep the implementation aligned with this repository's existing stack: Vite, TypeScript, Vue Router, and Pinia.
- Prefer small, focused components and explicit data flow.
- Keep source state minimal and derive display values with computed properties where possible.

## Data Source
Use the Open-Meteo forecast API:
- Forecast endpoint: `https://api.open-meteo.com/v1/forecast`
- Geocoding endpoint for search: `https://geocoding-api.open-meteo.com/v1/search`

Use the geocoding API to resolve user-entered place names into latitude and longitude, then call the forecast API with those coordinates.

## Core User Story
As a user, I can search for a location and immediately see:
- Current temperature
- Weather condition summary
- Feels-like temperature
- Wind speed
- Humidity
- A short multi-day forecast

## Functional Requirements
1. Provide a search input for city, town, or region names.
2. Show a list of matching locations when the search returns multiple results.
3. Let the user select one result and load weather data for that location.
4. Display a current conditions panel with the most important weather metrics.
5. Display a forecast section for the next 5 days.
6. Show loading, empty, and error states clearly.
7. Preserve the last selected location during the session. If reasonable, persist it locally so it is restored on refresh.
8. Prevent duplicate or unnecessary requests when the same location is selected repeatedly.

## UX Requirements
- Build a single-page layout with a strong visual hierarchy.
- The search area should be immediately visible near the top of the page.
- Current conditions should be the primary focal point.
- Forecast cards should be easy to scan at a glance.
- The layout must adapt well to narrow mobile screens and larger desktop widths.
- Use accessible labels, semantic structure, and sufficient contrast.
- Include helpful empty-state copy before a search is performed.
- Errors should explain what failed and offer a clear retry path.

## Suggested Feature Structure
Organize the feature into small units instead of building everything in `App.vue`.

Suggested responsibilities:
- `App.vue`: page shell and feature composition only
- Weather search component: user input and location selection
- Current weather component: headline metrics for the chosen location
- Forecast list component: 5-day forecast display
- Weather state store or composable: fetching, request state, selected location, derived values

## State and Data Handling
- Keep raw API responses normalized before they reach UI components.
- Store only the minimum shared state required for the selected location and request lifecycle.
- Derive formatted labels, units, and summaries from raw values.
- Handle incomplete API fields defensively.
- Map weather codes into human-readable condition text.

## API Expectations
Use Open-Meteo fields needed for the experience, including equivalents of:
- Current temperature
- Apparent temperature
- Relative humidity
- Wind speed
- Weather code
- Daily max and min temperatures
- Daily weather code
- Daily time values

Choose metric units unless the product explicitly adds unit switching.

## Non-Functional Requirements
- Keep the app fast and lightweight.
- Avoid unnecessary dependencies unless they clearly simplify the solution.
- Write readable, maintainable TypeScript.
- Use concise comments only where behavior would otherwise be unclear.
- Do not leave placeholder boilerplate UI in the final experience.

## Testing Expectations
Add or update tests that cover:
- Search and location selection flow
- Successful weather rendering
- Loading state behavior
- Error state behavior
- At least one derived formatting or mapping function

## Definition of Done
The task is complete when:
- A user can search for a location and select a valid result
- Current weather data renders correctly
- A 5-day forecast renders correctly
- Loading, empty, and error states are handled cleanly
- The UI is responsive and accessible
- The implementation fits the Vue 3 Composition API style used in this repository
- Relevant unit tests pass

## Output Style
Deliver a production-minded implementation, not a demo stub. Favor clarity, small components, predictable state, and a visibly polished interface.
