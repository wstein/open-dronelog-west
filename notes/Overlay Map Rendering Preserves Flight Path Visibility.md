---
id: 20260515173512
aliases:
  - 3D map visibility
  - OpenFreeMap building relief
tags:
  - maps
  - rendering
  - privacy
---
Open DroneLog renders 3D flight paths as a Deck.gl overlay above MapLibre so the drone track stays readable even when terrain and OpenFreeMap building relief are active.

## What

The map renderer uses Deck.gl `MapboxOverlay` with interleaving disabled for flight overlays. OpenFreeMap 3D uses the public OpenFreeMap Liberty style plus a MapLibre fill-extrusion building layer from the `openfreemap` vector source and `building` source layer.

The displayed flight path altitude is lifted slightly above the recorded telemetry altitude. The lift is a visual rendering offset only; it does not alter imported telemetry, chart values, exports, or tooltip metadata.

## Why

Separate overlay rendering keeps the flight path and media markers visible across terrain, buildings, and mobile GPU drivers. Interleaved rendering can restore building/path depth occlusion, but in this app it can also make the track too faint or clipped to inspect reliably. Visibility is the stronger product invariant for flight review.

OpenFreeMap fits the local-first privacy model because it does not require API keys for the public style endpoint and can be self-hosted later if deployments need fully offline map infrastructure.

## How

When changing flight-map rendering, keep Deck.gl interleaving disabled unless the replacement has been visually verified to preserve path contrast, media marker visibility, picking, and FlyCard capture. Keep any clipping mitigation visual-only so telemetry remains authoritative. Docker web deployments must allow OpenFreeMap tile/style requests in CSP before exposing the 3D style.

## Links

- No related project notes exist yet; link future map-rendering notes here when they are added.
