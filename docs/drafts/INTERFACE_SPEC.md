# INTERFACE SPECIFICATION: GlobalRadioGlobe

## 1. Component Hierarchy (Frontend)
- `index.html`: Entry point with `<div id="canvas-container"></div>` and `<div id="ui-root"></div>`.
- `src/frontend/main.js`: Main application controller.
- `src/frontend/globe.js`: Three.js implementation (Engine).
  - Handles Mesh, Materials, OrbitControls.
  - Exposes `onPointSelected(callback)` event.
- `src/frontend/ui.js`: DOM-based UI overlay.
  - `updateStationInfo(data)`: Updates the Now Playing card.
  - `showLoading(msg)` / `hideLoading()`: Feedback loops.

## 2. API Contract (Backend Library)
The backend logic will be a headless service `src/backend/radioService.js`.

### `fetchStations(lat, lon)`
- **Input:** `lat` (Number), `lon` (Number).
- **Process:**
  - Build URL: `https://de1.api.radio-browser.info/json/stations/search?lat=${lat}&lon=${lon}&radius=100&ssl=true`
  - Fetch results.
  - Map response to standard shape.
- **Output:** `Promise<StationObject[]>`
  ```json
  [
    {
      "id": "uuid",
      "name": "Radio Name",
      "url": "https://stream.url",
      "tags": ["jazz", "news"]
    }
  ]
  ```

## 3. State Management
- `currentState`: `IDLE` | `LOADING` | `PLAYING` | `ERROR`.
- `activeStation`: The currently playing station object.
- `lastCoords`: { lat, lon } of the last user click.

## 4. Visual Styles
- **Globe:** Dark water, glowing landmasses or realistic satellite texture.
- **UI:** Glassmorphism overlay (blur background, semi-transparent dark).
- **Transitions:** Fade in/out for the Station Card.
