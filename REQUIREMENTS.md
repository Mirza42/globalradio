# Project: Global Radio Player
## Overview
A web-based 3D application that allows users to explore live radio stations globally by interacting with a 3D Earth globe.

## User Stories

### US.1: The Virtual Earth
As a user, I want to see a high-quality 3D representation of the Earth so that I can visually navigate to different countries.
- **Priority**: High
- **Status**: Milestone 1

### US.2: Navigation & Exploration
As a user, I want to rotate the globe with my mouse and zoom in/out so that I can find specific regions or cities.
- **Priority**: High
- **Status**: Milestone 1

### US.3: Geographic Interaction
As a user, I want to click on any point on the globe and have the application identify the geographical coordinates (Latitude/Longitude).
- **Priority**: High
- **Status**: Milestone 1

### US.4: Station Discovery
As a user, I want the application to fetch radio stations from the Radio Browser API based on the city/region clicked on the globe.
- **Priority**: Medium
- **Status**: Milestone 2

### US.5: Live Audio Streaming
As a user, I want to select a station from the results and listen to its live FM feed.
- **Priority**: High
- **Status**: Milestone 2

### US.6: Station Metadata
As a user, I want to see the metadata of the currently playing station (Station Name, Format, Location).
- **Priority**: Low
- **Status**: Milestone 2

---

## Milestone 1: The 3D Globe - Acceptance Criteria

1. **Rendering**: A Three.js scene is initialized with a sphere representing Earth.
2. **Texturing**: The sphere uses realistic textures (Diffused map, Bump/Normal map).
3. **Lighting**: The scene includes appropriate lighting (Ambient and Directional).
4. **Interactivity**: Users can rotate and zoom the globe using mouse inputs.
5. **Raycasting**: A click on the globe triggers a Raycaster that returns the UV coordinates, which are converted to Latitude and Longitude.
6. **Performance**: The globe maintains 60 FPS on modern browsers.
