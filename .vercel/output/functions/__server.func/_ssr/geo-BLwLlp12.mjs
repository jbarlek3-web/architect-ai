//#region node_modules/.nitro/vite/services/ssr/assets/geo-BLwLlp12.js
var ORIGIN = {
	lat: 40.9,
	lng: -77.65
};
var PA_BOUNDS = {
	west: -80.62,
	south: 39.68,
	east: -74.69,
	north: 42.29
};
var YORK_BOUNDS = {
	west: -77.15,
	south: 39.71,
	east: -76.22,
	north: 40.24
};
var WEST_YORK = {
	lat: 39.9546,
	lng: -76.751
};
var M_PER_DEG_LAT = 111320;
function mPerDegLng(lat) {
	return M_PER_DEG_LAT * Math.cos(lat * Math.PI / 180);
}
function project(lng, lat) {
	return [(lng - ORIGIN.lng) * mPerDegLng(ORIGIN.lat), (ORIGIN.lat - lat) * M_PER_DEG_LAT];
}
function unproject(x, z) {
	return {
		lng: ORIGIN.lng + x / mPerDegLng(ORIGIN.lat),
		lat: ORIGIN.lat - z / M_PER_DEG_LAT
	};
}
function inBounds(lng, lat, b) {
	return lng >= b.west && lng <= b.east && lat >= b.south && lat <= b.north;
}
//#endregion
export { project as a, inBounds as i, WEST_YORK as n, unproject as o, YORK_BOUNDS as r, PA_BOUNDS as t };
