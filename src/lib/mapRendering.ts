export const FLIGHT_PATH_ALTITUDE_OFFSET_METERS = 2.5;
export const DECK_GL_INTERLEAVED = true;
export const FLIGHT_PATH_COLOR_POLYGON_OFFSET: [number, number] = [0, -100];
export const FLIGHT_PATH_SHADOW_RENDER_PARAMETERS = {
    depthCompare: 'less-equal',
    depthWriteEnabled: false,
} as const;
export const FLIGHT_PATH_COLOR_RENDER_PARAMETERS = {
    depthCompare: 'less-equal',
    depthWriteEnabled: true,
} as const;
export const TERRAIN_EXAGGERATION = 1.0;
export const TERRAIN_DEM_TILE_URL = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
export const TERRAIN_DEM_ATTRIBUTION = '<a href="https://registry.opendata.aws/terrain-tiles/">AWS Terrain Tiles</a>';

export function getAbsoluteTerrainElevation(
    terrainElevationOffsetMeters: number | null | undefined,
    terrainCenterElevationMeters: number | null | undefined
): number {
    return (terrainElevationOffsetMeters ?? 0) + (terrainCenterElevationMeters ?? 0);
}

export function getVisualFlightPathAltitude(
    altitudeMeters: number,
    is3D: boolean,
    terrainElevationOffsetMeters = 0
): number {
    return is3D ? terrainElevationOffsetMeters + altitudeMeters + FLIGHT_PATH_ALTITUDE_OFFSET_METERS : 0;
}
