# Implementation Plan - Phase 4: FRONT-END DEVELOPER (The Interface)

## Objective
Create a stunning 3D interactive globe and integrate it with the radio service and player UI.

## Tasks
1. **Initialize Three.js Scene**:
    - Setup Camera, Scene, and Renderer.
    - Create the Earth Sphere with high-quality textures.
    - Add Atmosphere/Glow effect for premium look.
2. **Implement Interactivity**:
    - Add OrbitControls.
    - Setup Raycaster for click detection.
    - Integrate `GeoUtils.vectorToGeo` to get lat/lon from clicks.
3. **Build UI Overlay**:
    - Use Tailwind CSS for a premium, glassmorphic design.
    - Create a sidebar for station search results.
    - Implement a Player HUD.
4. **Integration**:
    - Link globe clicks to `RadioService.fetchStations`.
    - Link station selection to `AudioController.play`.
5. **Polishing**:
    - Add smooth rotations and hover effects.

## Output
- `src/frontend/index.html`
- `src/frontend/app.js`
- `src/frontend/styles.css`
