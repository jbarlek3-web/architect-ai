export const ORIGIN = { lat: 40.9, lng: -77.65 };
export const PA_BOUNDS = { west: -80.62, south: 39.68, east: -74.69, north: 42.29 };
export const YORK_BOUNDS = { west: -77.15, south: 39.71, east: -76.22, north: 40.24 };
export const WEST_YORK = { lat: 39.9546, lng: -76.751 };

const M_PER_DEG_LAT = 111_320;

export function mPerDegLng(lat: number): number {
  return M_PER_DEG_LAT * Math.cos((lat * Math.PI) / 180);
}

export function project(lng: number, lat: number): [number, number] {
  const x = (lng - ORIGIN.lng) * mPerDegLng(ORIGIN.lat);
  const z = (ORIGIN.lat - lat) * M_PER_DEG_LAT;
  return [x, z];
}

export function unproject(x: number, z: number): { lng: number; lat: number } {
  const lng = ORIGIN.lng + x / mPerDegLng(ORIGIN.lat);
  const lat = ORIGIN.lat - z / M_PER_DEG_LAT;
  return { lng, lat };
}

export function inBounds(
  lng: number,
  lat: number,
  b: { west: number; south: number; east: number; north: number },
): boolean {
  return lng >= b.west && lng <= b.east && lat >= b.south && lat <= b.north;
}

export function spanMeters(b: { west: number; south: number; east: number; north: number }) {
  const width = (b.east - b.west) * mPerDegLng((b.south + b.north) / 2);
  const depth = (b.north - b.south) * M_PER_DEG_LAT;
  return { width, depth };
}
