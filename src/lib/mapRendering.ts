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

export function getVisualFlightPathAltitude(altitudeMeters: number, is3D: boolean): number {
    return is3D ? altitudeMeters + FLIGHT_PATH_ALTITUDE_OFFSET_METERS : 0;
}
