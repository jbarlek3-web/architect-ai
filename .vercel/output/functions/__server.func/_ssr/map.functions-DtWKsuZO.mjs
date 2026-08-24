import { t as createServerFn } from "./ssr.mjs";
import { i as inBounds, r as YORK_BOUNDS, t as PA_BOUNDS } from "./geo-BLwLlp12.mjs";
import { a as cacheSet, c as createServerRpc, f as mscSearchHref, h as viewportCacheKey, i as cacheGet, l as emptyUsgs, m as queryUsgsSite, n as cacheBinGet, o as cacheStats, r as cacheBinSet, s as cacheWrap, t as TTL, u as identifyCacheKey } from "./desk-feeds.server-CEKmN-Vh.mjs";
import { t as require_png } from "../_libs/pngjs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/map.functions-DtWKsuZO.js
var import_png = require_png();
var PASDA = "https://mapservices.pasda.psu.edu/server/rest/services/pasda";
var PA_PARCELS = "https://apps.pasda.psu.edu/arcgis/rest/services/PA_Parcels/MapServer";
var YORK = `${PASDA}/YorkCounty/MapServer`;
var YCPC = "https://arcweb1.ycpc.org/server/rest/services/OPEN_DATA/Parcels/FeatureServer/0";
var NHD = "https://hydro.nationalmap.gov/arcgis/rest/services/NHDPlus_HR/MapServer";
var SODA_MUNI = "https://data.pa.gov/resource/ednf-5bi6.geojson";
var TERRARIUM = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium";
function str(v) {
	if (v === null || v === void 0) return null;
	const s = String(v).trim();
	return s === "" || s === "null" ? null : s;
}
function num(v) {
	if (typeof v === "number" && Number.isFinite(v)) return v;
	if (typeof v === "string" && v.trim() !== "") {
		const n = Number(v);
		return Number.isFinite(n) ? n : null;
	}
	return null;
}
function pick(attrs, keys) {
	if (!attrs) return null;
	for (const key of keys) {
		const hit = str(attrs[key]);
		if (hit) return hit;
	}
	return null;
}
async function getJson(url, timeoutMs = 12e3) {
	const ctrl = new AbortController();
	const t = setTimeout(() => ctrl.abort(), timeoutMs);
	try {
		const res = await fetch(url, { signal: ctrl.signal });
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		return await res.json();
	} finally {
		clearTimeout(t);
	}
}
async function queryEnvelope(url, bbox, extra = {}, timeoutMs = 1e4) {
	const geometry = JSON.stringify({
		xmin: bbox.west,
		ymin: bbox.south,
		xmax: bbox.east,
		ymax: bbox.north,
		spatialReference: { wkid: 4326 }
	});
	const p = new URLSearchParams({
		f: "json",
		geometry,
		geometryType: "esriGeometryEnvelope",
		inSR: "4326",
		outSR: "4326",
		spatialRel: "esriSpatialRelIntersects",
		returnGeometry: extra.returnGeometry ?? "true",
		outFields: extra.outFields ?? "*",
		resultRecordCount: extra.resultRecordCount ?? "80",
		...extra
	});
	try {
		return (await getJson(`${url}/query?${p.toString()}`, timeoutMs)).features ?? [];
	} catch {
		return [];
	}
}
async function queryPoint(url, lng, lat, extra = {}, timeoutMs = 9e3) {
	const geometry = JSON.stringify({
		x: lng,
		y: lat,
		spatialReference: { wkid: 4326 }
	});
	const p = new URLSearchParams({
		f: "json",
		geometry,
		geometryType: "esriGeometryPoint",
		inSR: "4326",
		outSR: "4326",
		spatialRel: extra.spatialRel ?? "esriSpatialRelIntersects",
		returnGeometry: extra.returnGeometry ?? "false",
		outFields: extra.outFields ?? "*",
		resultRecordCount: extra.resultRecordCount ?? "4",
		...extra
	});
	try {
		return (await getJson(`${url}/query?${p.toString()}`, timeoutMs)).features ?? [];
	} catch {
		return [];
	}
}
function simplifyRing(ring, maxPts = 28) {
	if (ring.length <= maxPts) return ring.map((p) => [p[0], p[1]]);
	const step = Math.ceil(ring.length / maxPts);
	const out = [];
	for (let i = 0; i < ring.length; i += step) out.push([ring[i][0], ring[i][1]]);
	const last = ring[ring.length - 1];
	const first = out[0];
	if (last && first && (last[0] !== first[0] || last[1] !== first[1])) out.push([last[0], last[1]]);
	return out;
}
function polysFrom(features, idKey, color, heightAttr) {
	const out = [];
	features.forEach((f, i) => {
		const rings = (f.geometry?.rings ?? []).map((r) => simplifyRing(r));
		if (!rings.length) return;
		const id = pick(f.attributes, idKey) ?? `${color}-${i}`;
		const h = heightAttr ? num(f.attributes[heightAttr]) : null;
		out.push({
			id,
			rings,
			color,
			height: h && h > 0 ? Math.min(h * 3.2, 48) : void 0,
			label: pick(f.attributes, [
				"PROPADR",
				"ZNAME",
				"MUNICIPAL1",
				"COUNTY_NAM",
				"MUSYM"
			]) ?? void 0
		});
	});
	return out.slice(0, 90);
}
function linesFrom(features, idKey) {
	const out = [];
	features.forEach((f, i) => {
		(f.geometry?.paths ?? []).forEach((path, pi) => {
			if (path.length < 2) return;
			out.push({
				id: `${pick(f.attributes, idKey) ?? i}-${pi}`,
				path: simplifyRing(path, 40)
			});
		});
	});
	return out.slice(0, 120);
}
function ringFromGeoJson(geom) {
	if (!geom?.coordinates) return [];
	if (geom.type === "Polygon") return geom.coordinates;
	if (geom.type === "MultiPolygon") return geom.coordinates.flat();
	return [];
}
async function loadSodaMunis(bbox) {
	try {
		const where = `within_box(the_geom,${bbox.north},${bbox.west},${bbox.south},${bbox.east})`;
		return ((await getJson(`${SODA_MUNI}?$where=${encodeURIComponent(where)}&$limit=40`, 8e3)).features ?? []).map((f, i) => ({
			attributes: {
				...f.properties ?? {},
				MUNICIPAL1: pick(f.properties, ["municipal1", "municipal_"]) ?? `muni-${i}`
			},
			geometry: { rings: ringFromGeoJson(f.geometry ?? {}) }
		}));
	} catch {
		return [];
	}
}
async function queryViewport(input) {
	const { value } = await cacheWrap(viewportCacheKey(input, input.zoom), TTL.viewport, () => queryViewportLive(input));
	return value;
}
async function queryViewportLive(input) {
	const bbox = {
		west: Math.max(PA_BOUNDS.west, input.west),
		south: Math.max(PA_BOUNDS.south, input.south),
		east: Math.min(PA_BOUNDS.east, input.east),
		north: Math.min(PA_BOUNDS.north, input.north)
	};
	const zoom = input.zoom;
	const yorkish = inBounds((bbox.west + bbox.east) / 2, (bbox.south + bbox.north) / 2, YORK_BOUNDS);
	const span = Math.max(bbox.east - bbox.west, bbox.north - bbox.south);
	const countiesP = cacheWrap("counties:pa:v1", TTL.counties, () => queryEnvelope(`${PA_PARCELS}/0`, PA_BOUNDS, {
		outFields: "COUNTY,COUNTY_NAM,NAME",
		resultRecordCount: "70"
	})).then((r) => r.value);
	const muniP = zoom >= 8 ? queryEnvelope(`${PASDA}/PennDOT/MapServer/10`, bbox, {
		outFields: "COUNTY_NAM,MUNICIPAL1,CLASS_OF_M",
		resultRecordCount: "40"
	}) : Promise.resolve([]);
	const parcelP = zoom >= 14 && span < .08 ? yorkish ? queryEnvelope(YCPC, bbox, {
		outFields: "PIDN,PROPADR,OWNER_FULL,ACRES,NUM_STORIE,CLASS",
		resultRecordCount: "70"
	}) : queryEnvelope(`${PA_PARCELS}/1`, bbox, {
		outFields: "PIN,Source",
		resultRecordCount: "70"
	}) : Promise.resolve([]);
	const yorkParcelP = yorkish && zoom >= 14 && span < .08 ? queryEnvelope(`${YORK}/31`, bbox, {
		outFields: "PIDN,PROPADR,OWNER_FULL,ACRES,NUM_STORIE,CLASS",
		resultRecordCount: "40"
	}) : Promise.resolve([]);
	const zoningP = yorkish && zoom >= 12 ? queryEnvelope(`${YORK}/36`, bbox, {
		outFields: "ZNAME,ZCODE,DISTRICT,MIN_FRONT,MIN_SIDE,MAX_BLDG_H",
		resultRecordCount: "40"
	}) : Promise.resolve([]);
	const soilsP = zoom >= 11 ? yorkish ? queryEnvelope(`${YORK}/33`, bbox, {
		outFields: "MUSYM,MUKEY,OBJECTID",
		resultRecordCount: "30"
	}) : queryEnvelope(`${PASDA}/Soils_PA/MapServer/0`, bbox, {
		outFields: "MUSYM,MUKEY",
		resultRecordCount: "30"
	}) : Promise.resolve([]);
	const floodP = zoom >= 11 ? queryEnvelope(`${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`, bbox, {
		outFields: "FLD_ZONE,SFHA_TF",
		resultRecordCount: "40"
	}) : Promise.resolve([]);
	const wetP = zoom >= 11 ? queryEnvelope(`${PASDA}/NWI2009/MapServer/4`, bbox, {
		outFields: "WETLAND_TY,ATTRIBUTE",
		resultRecordCount: "30"
	}) : Promise.resolve([]);
	const lakesP = zoom >= 11 ? yorkish ? queryEnvelope(`${YORK}/41`, bbox, {
		outFields: "OBJECTID",
		resultRecordCount: "40"
	}) : queryEnvelope(`${NHD}/9`, bbox, {
		outFields: "GNIS_NAME,OBJECTID",
		resultRecordCount: "30"
	}) : Promise.resolve([]);
	const roadsP = zoom >= 12 ? yorkish ? queryEnvelope(`${YORK}/18`, bbox, {
		outFields: "OBJECTID",
		resultRecordCount: "90"
	}) : queryEnvelope(`${PASDA}/PennDOT/MapServer/4`, bbox, {
		outFields: "ST_RT_NO",
		resultRecordCount: "70"
	}) : Promise.resolve([]);
	const localRoadsP = zoom >= 14 && !yorkish ? queryEnvelope(`${PASDA}/PennDOT/MapServer/3`, bbox, {
		outFields: "ST_RT_NO,OBJECTID",
		resultRecordCount: "50"
	}) : Promise.resolve([]);
	const railsP = zoom >= 10 ? yorkish ? queryEnvelope(`${YORK}/20`, bbox, {
		outFields: "OBJECTID",
		resultRecordCount: "40"
	}) : queryEnvelope(`${PASDA}/PennDOT/MapServer/22`, bbox, {
		outFields: "OBJECTID",
		resultRecordCount: "40"
	}) : Promise.resolve([]);
	const streamsP = zoom >= 11 ? yorkish ? queryEnvelope(`${YORK}/16`, bbox, {
		outFields: "OBJECTID",
		resultRecordCount: "80"
	}) : queryEnvelope(`${NHD}/3`, bbox, {
		outFields: "GNIS_NAME,OBJECTID",
		resultRecordCount: "50"
	}) : Promise.resolve([]);
	const yorkMuniP = yorkish && zoom >= 10 ? queryEnvelope(`${YORK}/30`, bbox, {
		outFields: "MUNI_NAME,MUNICIPAL1,NAME",
		resultRecordCount: "40"
	}) : Promise.resolve([]);
	const sodaP = zoom >= 8 && zoom < 14 ? loadSodaMunis(bbox) : Promise.resolve([]);
	const [counties, muni, parcels, yorkParcels, zoning, soils, flood, wet, lakes, roads, localRoads, rails, streams, yorkMuni, sodaMuni] = await Promise.all([
		countiesP,
		muniP,
		parcelP,
		yorkParcelP,
		zoningP,
		soilsP,
		floodP,
		wetP,
		lakesP,
		roadsP,
		localRoadsP,
		railsP,
		streamsP,
		yorkMuniP,
		sodaP
	]);
	const parcelFeats = parcels.length ? parcels : yorkParcels;
	return {
		counties: polysFrom(counties, [
			"COUNTY_NAM",
			"NAME",
			"COUNTY"
		], "#3d6ad4"),
		municipalities: [
			...polysFrom(muni, ["MUNICIPAL1"], "#8f9194"),
			...polysFrom(yorkMuni, [
				"MUNI_NAME",
				"MUNICIPAL1",
				"NAME"
			], "#8f9194"),
			...polysFrom(sodaMuni, ["municipal1", "MUNICIPAL1"], "#8f9194")
		].slice(0, 90),
		parcels: polysFrom(parcelFeats, ["PIDN", "PIN"], "#69ff87"),
		zoning: polysFrom(zoning, ["ZCODE", "ZNAME"], "#0052fe"),
		soils: polysFrom(soils, ["MUSYM"], "#7a5a32"),
		flood: polysFrom(flood.filter((f) => pick(f.attributes, ["SFHA_TF"]) === "T" || /A|V/.test(pick(f.attributes, ["FLD_ZONE"]) ?? "")), ["FLD_ZONE"], "#3d8bff"),
		wetlands: polysFrom(wet, ["ATTRIBUTE", "WETLAND_TY"], "#1f6b45"),
		lakes: polysFrom(lakes, ["OBJECTID", "GNIS_NAME"], "#1c4f8a"),
		roads: [...linesFrom(roads, ["OBJECTID", "ST_RT_NO"]), ...linesFrom(localRoads, ["OBJECTID", "ST_RT_NO"])].slice(0, 140),
		rails: linesFrom(rails, ["OBJECTID"]),
		streams: linesFrom(streams, ["OBJECTID", "GNIS_NAME"])
	};
}
async function identifyParcel(lng, lat) {
	const { value } = await cacheWrap(identifyCacheKey(lng, lat), TTL.identify, () => identifyParcelLive(lng, lat));
	return value;
}
async function identifyParcelLive(lng, lat) {
	const yorkish = inBounds(lng, lat, YORK_BOUNDS);
	const nearby = {
		distance: "40",
		units: "esriSRUnit_Meter",
		returnGeometry: "false"
	};
	const [ycpc, yorkParcel, pasdaParcel, zoning, flood, soil, wet, muni, school, usgsPack] = await Promise.all([
		yorkish ? queryPoint(YCPC, lng, lat, {
			outFields: "PIDN,PROPADR,OWNER_FULL,ACRES,CLASS,LUC,YRBLT,NUM_STORIE,STYLE,RES_LIVING_AREA,APRTOTAL,PRICE,SALEDT,SCHOOL_DIS,CLEAN_GREEN,DEED_BK,DEED_PG",
			...nearby
		}) : Promise.resolve([]),
		yorkish ? queryPoint(`${YORK}/31`, lng, lat, {
			outFields: "PIDN,PROPADR,OWNER_FULL,ACRES,CLASS,LUC,YRBLT,NUM_STORIE,STYLE,RES_LIVING,APRTOTAL,PRICE,SALEDT,SCHOOL_DIS,CLEAN_GREE,DEED_BK,DEED_PG",
			...nearby
		}) : Promise.resolve([]),
		queryPoint(`${PA_PARCELS}/1`, lng, lat, {
			outFields: "PIN,Source,Date",
			returnGeometry: "true"
		}),
		yorkish ? queryPoint(`${YORK}/36`, lng, lat, { outFields: "ZNAME,ZCODE,DISTRICT,ZONE_TYPE,MIN_FRONT,MIN_SIDE,MIN_LOT_SI,MAX_BLDG_H,MAX_LOT_CO,USE_AG,USE_SINGLE,USE_TWO_FA,USE_MULTI_,USE_RETAIL,USE_INDUST,USE_OTHER" }) : Promise.resolve([]),
		queryPoint(`${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`, lng, lat, { outFields: "FLD_ZONE,ZONE_SUBTY,SFHA_TF" }),
		queryPoint(`${PASDA}/Soils_PA/MapServer/0`, lng, lat, { outFields: "MUSYM,MUKEY" }),
		queryPoint(`${PASDA}/NWI2009/MapServer/4`, lng, lat, { outFields: "WETLAND_TY,ATTRIBUTE" }),
		queryPoint(`${PASDA}/PennDOT/MapServer/10`, lng, lat, { outFields: "COUNTY_NAM,MUNICIPAL1,CLASS_OF_M" }),
		queryPoint(`${PASDA}/PennDOT/MapServer/11`, lng, lat, { outFields: "SCHOOL_NAM,SCHOOL_DIS" }),
		queryUsgsSite(lng, lat).catch(() => ({
			usgs: emptyUsgs(lat, lng),
			sources: []
		}))
	]);
	const p = ycpc[0]?.attributes ?? yorkParcel[0]?.attributes ?? pasdaParcel[0]?.attributes;
	const z = zoning[0]?.attributes;
	const fl = flood[0]?.attributes;
	const sl = soil[0]?.attributes;
	const w = wet[0]?.attributes;
	const m = muni[0]?.attributes;
	const sch = school[0]?.attributes;
	const sfha = pick(fl, ["SFHA_TF"]) === "T";
	const uses = [];
	if (z) {
		const yes = (k) => {
			const v = pick(z, [k]);
			return !!v && /^(y|yes|1|t|true)$/i.test(v);
		};
		if (yes("USE_AG")) uses.push("Ag");
		if (yes("USE_SINGLE")) uses.push("SFR");
		if (yes("USE_TWO_FA")) uses.push("Two-family");
		if (yes("USE_MULTI_")) uses.push("Multifamily");
		if (yes("USE_RETAIL")) uses.push("Retail");
		if (yes("USE_INDUST")) uses.push("Industrial");
		if (yes("USE_OTHER")) uses.push("Other");
	}
	const flags = [];
	if (sfha) flags.push(`SFHA flood zone ${pick(fl, ["FLD_ZONE"]) ?? ""}`.trim());
	if (wet.length) flags.push(`Wetland (${pick(w, ["WETLAND_TY", "ATTRIBUTE"]) ?? "present"})`);
	if (pick(p, ["CLEAN_GREEN", "CLEAN_GREE"])) flags.push("Clean & Green");
	const rings = pasdaParcel[0]?.geometry?.rings;
	let lotSf = null;
	if (rings?.[0]) {
		let area = 0;
		const ring = rings[0];
		for (let i = 0; i < ring.length - 1; i++) area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
		const m2 = Math.abs(area) / 2 * 111320 * 111320 * Math.cos(lat * Math.PI / 180);
		if (m2 > 5) lotSf = Math.round(m2 * 10.7639);
	}
	const acres = num(p?.ACRES);
	const saleMs = num(p?.SALEDT);
	const saleDate = saleMs && saleMs > 1e11 ? new Date(saleMs).toISOString().slice(0, 10) : saleMs ? String(saleMs) : null;
	return {
		lng,
		lat,
		source: ycpc.length || yorkParcel.length ? "York County Assessment / YCPC parcels (Hub 803b4da3)" : "PASDA Pennsylvania Parcels",
		parcel: {
			pin: pick(p, ["PIDN", "PIN"]),
			address: pick(p, ["PROPADR"]),
			owner: pick(p, ["OWNER_FULL"]),
			acres,
			lotSf: acres ? Math.round(acres * 43560) : lotSf,
			classCode: pick(p, ["CLASS"]),
			landUse: pick(p, ["LUC"]),
			yearBuilt: num(p?.YRBLT),
			stories: num(p?.NUM_STORIE),
			style: pick(p, ["STYLE"]),
			livingArea: num(p?.RES_LIVING_AREA) ?? num(p?.RES_LIVING),
			assessed: num(p?.APRTOTAL),
			salePrice: num(p?.PRICE),
			saleDate,
			school: pick(p, ["SCHOOL_DIS"]) ?? pick(sch, ["SCHOOL_NAM", "SCHOOL_DIS"]),
			cleanGreen: pick(p, ["CLEAN_GREEN", "CLEAN_GREE"]),
			deed: [pick(p, ["DEED_BK"]), pick(p, ["DEED_PG"])].filter(Boolean).join("/") || null
		},
		zoning: {
			district: pick(z, ["DISTRICT", "ZCODE"]),
			name: pick(z, ["ZNAME", "GZ_NAME"]),
			type: pick(z, ["ZONE_TYPE"]),
			minFrontFt: num(z?.MIN_FRONT),
			minSideFt: num(z?.MIN_SIDE),
			minLotSf: num(z?.MIN_LOT_SI),
			maxHeightFt: num(z?.MAX_BLDG_H),
			maxCoveragePct: num(z?.MAX_LOT_CO),
			uses
		},
		jurisdiction: {
			county: pick(m, ["COUNTY_NAM"]),
			municipality: pick(m, ["MUNICIPAL1"]),
			class: pick(m, ["CLASS_OF_M"]),
			schoolDistrict: pick(sch, ["SCHOOL_NAM", "SCHOOL_DIS"])
		},
		flood: {
			zone: pick(fl, ["FLD_ZONE"]),
			sfha,
			subtype: pick(fl, ["ZONE_SUBTY"])
		},
		soils: {
			musym: pick(sl, ["MUSYM"]),
			mukey: pick(sl, ["MUKEY"])
		},
		wetlands: {
			present: wet.length > 0,
			type: pick(w, ["WETLAND_TY", "ATTRIBUTE"])
		},
		elevFt: usgsPack.usgs.elevFt,
		mscHref: mscSearchHref(lat, lng, pick(p, ["PROPADR"])),
		nlcdClass: usgsPack.usgs.nlcdClass,
		huc12: usgsPack.usgs.huc12,
		hucName: usgsPack.usgs.hucName,
		flags
	};
}
function lonLatToTile(lng, lat, z) {
	const n = 2 ** z;
	const x = Math.floor((lng + 180) / 360 * n);
	const latRad = lat * Math.PI / 180;
	return {
		x,
		y: Math.floor((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n)
	};
}
function tileToLng(x, z) {
	return x / 2 ** z * 360 - 180;
}
function tileToLat(y, z) {
	const n = Math.PI - 2 * Math.PI * y / 2 ** z;
	return 180 / Math.PI * Math.atan(.5 * (Math.exp(n) - Math.exp(-n)));
}
async function loadTerrainGrid() {
	const cached = cacheGet("terrain:pa:v1");
	if (cached?.heights?.length) return cached;
	const z = 7;
	const a = lonLatToTile(PA_BOUNDS.west, PA_BOUNDS.north, z);
	const b = lonLatToTile(PA_BOUNDS.east, PA_BOUNDS.south, z);
	const minX = Math.min(a.x, b.x);
	const maxX = Math.max(a.x, b.x);
	const minY = Math.min(a.y, b.y);
	const maxY = Math.max(a.y, b.y);
	const tiles = [];
	for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) try {
		let buf = cacheBinGet([
			"dem",
			String(z),
			String(x),
			`${y}.png`
		]);
		if (!buf) {
			const res = await fetch(`${TERRARIUM}/${z}/${x}/${y}.png`);
			if (!res.ok) continue;
			buf = Buffer.from(await res.arrayBuffer());
			cacheBinSet([
				"dem",
				String(z),
				String(x),
				`${y}.png`
			], buf);
		}
		const png = import_png.PNG.sync.read(buf);
		tiles.push({
			x,
			y,
			png
		});
	} catch {}
	const west = tileToLng(minX, z);
	const east = tileToLng(maxX + 1, z);
	const north = tileToLat(minY, z);
	const south = tileToLat(maxY + 1, z);
	const cols = 160;
	const rows = 112;
	const heights = new Array(17920).fill(180);
	function sample(lng, lat) {
		if (!tiles.length) {
			const ridge = Math.sin((lng + 77.5) / 2.2 * Math.PI) * 220;
			const valley = Math.cos((lat - 40.2) / 1.1 * Math.PI) * 140;
			return 160 + ridge + valley;
		}
		const n = 2 ** z;
		const fx = (lng + 180) / 360 * n;
		const latRad = lat * Math.PI / 180;
		const fy = (1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n;
		const tx = Math.floor(fx);
		const ty = Math.floor(fy);
		const tile = tiles.find((t) => t.x === tx && t.y === ty);
		if (!tile) return 180;
		const px = Math.min(tile.png.width - 1, Math.max(0, Math.floor((fx - tx) * tile.png.width)));
		const py = Math.min(tile.png.height - 1, Math.max(0, Math.floor((fy - ty) * tile.png.height)));
		const idx = tile.png.width * py + px << 2;
		const r = tile.png.data[idx];
		const g = tile.png.data[idx + 1];
		const bch = tile.png.data[idx + 2];
		return r * 256 + g + bch / 256 - 32768;
	}
	for (let row = 0; row < rows; row++) {
		const lat = north + (south - north) * row / 111;
		for (let col = 0; col < cols; col++) {
			const h = sample(west + (east - west) * col / 159, lat);
			heights[row * cols + col] = Number.isFinite(h) ? Math.max(0, Math.min(1200, h)) : 180;
		}
	}
	const grid = {
		west,
		south,
		east,
		north,
		cols,
		rows,
		heights
	};
	cacheSet("terrain:pa:v1", grid, TTL.terrain);
	return grid;
}
var getTerrainGrid_createServerFn_handler = createServerRpc({
	id: "e57a61844eb4c426b4389689a187c595b8c261f79bcfe144da3f106d58c53ec4",
	name: "getTerrainGrid",
	filename: "src/lib/map.functions.ts"
}, (opts) => getTerrainGrid.__executeServer(opts));
var getTerrainGrid = createServerFn({ method: "GET" }).handler(getTerrainGrid_createServerFn_handler, async () => {
	return loadTerrainGrid();
});
var getMapViewport_createServerFn_handler = createServerRpc({
	id: "ccb5ee3bed0d32108f5dacf98f6cbeabece040f45d72eac0c4fdec4b10f5e42a",
	name: "getMapViewport",
	filename: "src/lib/map.functions.ts"
}, (opts) => getMapViewport.__executeServer(opts));
var getMapViewport = createServerFn({ method: "POST" }).validator((input) => input).handler(getMapViewport_createServerFn_handler, async ({ data }) => queryViewport(data));
var identifyMapParcel_createServerFn_handler = createServerRpc({
	id: "d63d9f18d2ce5cf812f8a448b9d1f6c6e8661b6c9f9a338189e9be821c2c4411",
	name: "identifyMapParcel",
	filename: "src/lib/map.functions.ts"
}, (opts) => identifyMapParcel.__executeServer(opts));
var identifyMapParcel = createServerFn({ method: "POST" }).validator((input) => input).handler(identifyMapParcel_createServerFn_handler, async ({ data }) => identifyParcel(data.lng, data.lat));
var getTileCacheStats_createServerFn_handler = createServerRpc({
	id: "8a74428ae4ed4460c1f034f125afb6cf32fc489f4dd01663d3ebee8e2b434542",
	name: "getTileCacheStats",
	filename: "src/lib/map.functions.ts"
}, (opts) => getTileCacheStats.__executeServer(opts));
var getTileCacheStats = createServerFn({ method: "GET" }).handler(getTileCacheStats_createServerFn_handler, async () => cacheStats());
//#endregion
export { getMapViewport_createServerFn_handler, getTerrainGrid_createServerFn_handler, getTileCacheStats_createServerFn_handler, identifyMapParcel_createServerFn_handler };
