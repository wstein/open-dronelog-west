import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MAP_TYPE_OPTIONS,
  OPENFREEMAP_3D_STYLE,
  getMapStyle,
  type MapType,
} from '../src/lib/mapStyles.ts';

test('OpenFreeMap 3D is exposed as a selectable map style', () => {
  const option = MAP_TYPE_OPTIONS.find((candidate) => candidate.value === 'ofm-3d');

  assert.deepEqual(option, {
    value: 'ofm-3d',
    labelKey: 'mapType.ofm3d',
  });
  assert.equal(getMapStyle('ofm-3d' satisfies MapType, 'light'), OPENFREEMAP_3D_STYLE);
  assert.equal(OPENFREEMAP_3D_STYLE, 'https://tiles.openfreemap.org/styles/liberty');
});
