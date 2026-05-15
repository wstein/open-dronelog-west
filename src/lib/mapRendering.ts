export const FLIGHT_PATH_ALTITUDE_OFFSET_METERS = 2.5;

export function getVisualFlightPathAltitude(altitudeMeters: number, is3D: boolean): number {
    return is3D ? altitudeMeters + FLIGHT_PATH_ALTITUDE_OFFSET_METERS : 0;
}
