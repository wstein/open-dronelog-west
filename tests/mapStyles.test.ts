import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MAP_TYPE_OPTIONS,
  OPENFREEMAP_3D_STYLE,
  getMapStyle,
  type MapType,
} from '../src/lib/mapStyles.ts';
import { FLIGHT_PATH_ALTITUDE_OFFSET_METERS, getVisualFlightPathAltitude } from '../src/lib/mapRendering.ts';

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
  assert.equal(getVisualFlightPathAltitude(42, false), 0);
});
