import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  MAP_TYPE_OPTIONS,
  OPENFREEMAP_3D_STYLE,
  getMapStyle,
  type MapType,
} from '../src/lib/mapStyles.ts';
import {
  DECK_GL_INTERLEAVED,
  FLIGHT_PATH_ALTITUDE_OFFSET_METERS,
  FLIGHT_PATH_COLOR_POLYGON_OFFSET,
  FLIGHT_PATH_COLOR_RENDER_PARAMETERS,
  FLIGHT_PATH_SHADOW_RENDER_PARAMETERS,
  TERRAIN_DEM_TILE_URL,
  TERRAIN_EXAGGERATION,
  getAbsoluteTerrainElevation,
  getVisualFlightPathAltitude,
} from '../src/lib/mapRendering.ts';

test('OpenFreeMap 3D is exposed as a selectable map style', () => {
  const option = MAP_TYPE_OPTIONS.find((candidate) => candidate.value === 'ofm-3d');

  assert.deepEqual(option, {
    value: 'ofm-3d',
    labelKey: 'mapType.ofm3d',
  });
  assert.equal(getMapStyle('ofm-3d' satisfies MapType, 'light'), OPENFREEMAP_3D_STYLE);
  assert.equal(OPENFREEMAP_3D_STYLE, 'https://tiles.openfreemap.org/styles/liberty');
});

test('3D flight path geometry receives a visual altitude lift only in 3D mode', () => {
  assert.equal(FLIGHT_PATH_ALTITUDE_OFFSET_METERS, 2.5);
  assert.equal(getVisualFlightPathAltitude(42, true), 44.5);
  assert.equal(getVisualFlightPathAltitude(42, true, 1200), 1244.5);
  assert.equal(getVisualFlightPathAltitude(42, false), 0);
});

test('terrain elevation offsets are converted to absolute deck.gl altitudes', () => {
  assert.equal(getAbsoluteTerrainElevation(25, 1175), 1200);
  assert.equal(getAbsoluteTerrainElevation(null, 1175), 1175);
  assert.equal(getAbsoluteTerrainElevation(25, undefined), 25);
});

test('Deck.gl interleaving is enabled with layer-specific z-fighting controls', () => {
  assert.equal(DECK_GL_INTERLEAVED, true);
  assert.deepEqual(FLIGHT_PATH_COLOR_POLYGON_OFFSET, [0, -100]);
  assert.deepEqual(FLIGHT_PATH_SHADOW_RENDER_PARAMETERS, {
    depthCompare: 'less-equal',
    depthWriteEnabled: false,
  });
  assert.deepEqual(FLIGHT_PATH_COLOR_RENDER_PARAMETERS, {
    depthCompare: 'less-equal',
    depthWriteEnabled: true,
  });
});

test('Docker CSP allows OpenFreeMap style and tile requests', () => {
  const nginxConf = readFileSync(new URL('../docker/nginx.conf', import.meta.url), 'utf8');
  const csp = nginxConf.match(/Content-Security-Policy "([^"]+)"/)?.[1] ?? '';

  assert.match(csp, /img-src[^;]*https:\/\/tiles\.openfreemap\.org/);
  assert.match(csp, /connect-src[^;]*https:\/\/tiles\.openfreemap\.org/);
  assert.match(csp, /img-src[^;]*https:\/\/s3\.amazonaws\.com/);
  assert.match(csp, /connect-src[^;]*https:\/\/s3\.amazonaws\.com/);
});

test('3D terrain relief uses explicit Terrarium DEM tiles', () => {
  assert.equal(TERRAIN_DEM_TILE_URL, 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png');
  assert.equal(TERRAIN_EXAGGERATION, 1.0);
});
