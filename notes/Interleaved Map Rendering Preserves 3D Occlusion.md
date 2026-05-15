---
id: 20260515173512
aliases:
  - 3D map occlusion
  - OpenFreeMap building relief
tags:
  - maps
  - rendering
  - privacy
---
Open DroneLog renders 3D flight paths in the same WebGL context as MapLibre when building relief is active, so terrain and buildings can participate in the same depth test as the drone track.

## What

The map renderer uses Deck.gl `MapboxOverlay` in interleaved mode for flight overlays. OpenFreeMap 3D uses the public OpenFreeMap Liberty style plus a MapLibre fill-extrusion building layer from the `openfreemap` vector source and `building` source layer.

The displayed flight path altitude is lifted slightly above the recorded telemetry altitude. The lift is a visual rendering offset only; it does not alter imported telemetry, chart values, exports, or tooltip metadata.

## Why

Separate overlay canvases keep a flight path visible, but they also make buildings unable to occlude the path. That breaks spatial interpretation in dense urban flights. Interleaved rendering restores depth-buffer behavior, while the visual altitude lift reduces distracting clipping caused by noisy GPS or barometric height samples.

OpenFreeMap fits the local-first privacy model because it does not require API keys for the public style endpoint and can be self-hosted later if deployments need fully offline map infrastructure.

## How

When changing flight-map rendering, keep the overlay interleaved unless a replacement preserves 3D occlusion another way. Keep any clipping mitigation visual-only so telemetry remains authoritative. Docker web deployments must allow OpenFreeMap tile/style requests in CSP before exposing the 3D style.

## Links

- No related project notes exist yet; link future map-rendering notes here when they are added.
