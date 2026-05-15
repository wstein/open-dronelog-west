---
id: 20260515173512
aliases:
  - 3D map occlusion
  - OpenFreeMap building relief
  - DEM terrain relief
  - flight path z-fighting
tags:
  - maps
  - rendering
  - privacy
---
Open DroneLog renders 3D flight paths in MapLibre's shared WebGL scene so OpenFreeMap building relief and third-party DEM terrain can depth-test against the drone track while the telemetry colors remain readable.

## What

The map renderer uses Deck.gl `MapboxOverlay` with interleaving enabled for flight overlays. OpenFreeMap 3D uses the public OpenFreeMap Liberty style and its `openmaptiles` vector source for building relief. Terrain relief is separate from OpenFreeMap: MapLibre receives AWS Terrarium DEM tiles as a third-party `raster-dem` source, applies them with `setTerrain` at real scale, and adds a hillshade layer backed by a separate DEM source so elevation reads visibly in pitched views.

The displayed flight path and media marker altitudes are computed from MapLibre's absolute terrain elevation at each coordinate plus the recorded flight height and a small visual lift. MapLibre reports queried terrain elevation relative to the map center elevation, while Deck.gl's interleaved view state already carries the center elevation, so rendering code adds both values before positioning flight geometry. The lift is a visual rendering offset only; it does not alter imported telemetry, chart values, exports, or tooltip metadata. The wider shadow path also disables depth writes, and the colored path uses a negative polygon offset so overlapping path layers do not z-fight when they share the same GPS coordinates.

## Why

Interleaved rendering is needed for DEM terrain and building relief to participate in the same depth buffer as the drone path. Without extra layer state, the wider path shadow and narrower colored telemetry path collide at identical depth values, causing the color layer to disappear behind the shadow. Shadow depth-write suppression plus a colored-path polygon offset preserves both 3D relief behavior and telemetry color readability.

OpenFreeMap fits the local-first privacy model because it does not require API keys for the public style endpoint and can be self-hosted later if deployments need fully offline vector-map infrastructure. The AWS Terrarium DEM terrain source is a separate external dependency and must be allowlisted alongside OpenFreeMap in Docker CSP.

## How

When changing flight-map rendering, keep Deck.gl interleaving enabled only with explicit layer-level z-fighting controls for overlapping path layers. Terrain synchronization must run after style load and on map idle so source injection and terrain-elevation path recalculation are not skipped during style changes. Verify path contrast, media marker visibility, picking, and FlyCard capture after changing depth parameters. Keep any clipping mitigation visual-only so telemetry remains authoritative. Docker web deployments must allow OpenFreeMap tile/style requests and AWS DEM tile requests in CSP before exposing the 3D style.

## Links

- No related project notes exist yet; link future map-rendering notes here when they are added.
