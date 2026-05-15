---
id: 20260515173512
aliases:
  - 3D map occlusion
  - OpenFreeMap building relief
  - flight path z-fighting
tags:
  - maps
  - rendering
  - privacy
---
Open DroneLog renders 3D flight paths in MapLibre's shared WebGL scene so OpenFreeMap building relief and terrain can depth-test against the drone track while the telemetry colors remain readable.

## What

The map renderer uses Deck.gl `MapboxOverlay` with interleaving enabled for flight overlays. OpenFreeMap 3D uses the public OpenFreeMap Liberty style plus a MapLibre fill-extrusion building layer from the `openfreemap` vector source and `building` source layer.

The displayed flight path altitude is lifted slightly above the recorded telemetry altitude. The lift is a visual rendering offset only; it does not alter imported telemetry, chart values, exports, or tooltip metadata. The wider shadow path also disables depth writes, and the colored path uses a negative polygon offset so overlapping path layers do not z-fight when they share the same GPS coordinates.

## Why

Interleaved rendering is needed for terrain and building relief to participate in the same depth buffer as the drone path. Without extra layer state, the wider path shadow and narrower colored telemetry path collide at identical depth values, causing the color layer to disappear behind the shadow. Shadow depth-write suppression plus a colored-path polygon offset preserves both 3D relief behavior and telemetry color readability.

OpenFreeMap fits the local-first privacy model because it does not require API keys for the public style endpoint and can be self-hosted later if deployments need fully offline map infrastructure.

## How

When changing flight-map rendering, keep Deck.gl interleaving enabled only with explicit layer-level z-fighting controls for overlapping path layers. Verify path contrast, media marker visibility, picking, and FlyCard capture after changing depth parameters. Keep any clipping mitigation visual-only so telemetry remains authoritative. Docker web deployments must allow OpenFreeMap tile/style requests in CSP before exposing the 3D style.

## Links

- No related project notes exist yet; link future map-rendering notes here when they are added.
