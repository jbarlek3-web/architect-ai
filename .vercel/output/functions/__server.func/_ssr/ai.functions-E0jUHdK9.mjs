import { t as SYSTEM_PROMPT } from "./lib-CSI1TIIU.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { c as createServerRpc, d as loadMacroTape, m as queryUsgsSite, p as queryFemaMsc, s as cacheWrap, t as TTL } from "./desk-feeds.server-CEKmN-Vh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai.functions-E0jUHdK9.js
var HUD = "https://services.arcgis.com/VTyQ9soqVukalItT/arcgis/rest/services";
var HPI_METRO = "https://www.fhfa.gov/hpi/download/quarterly_datasets/hpi_at_metro.txt";
var HPI_STATE = "https://www.fhfa.gov/hpi/download/quarterly_datasets/hpi_po_state.txt";
function str$1(v) {
	if (v === null || v === void 0) return null;
	const s = String(v).trim();
	return s === "" || s === "null" ? null : s;
}
function num$1(v) {
	if (typeof v === "number" && Number.isFinite(v)) return v;
	if (typeof v === "string" && v.trim() !== "") {
		const n = Number(v.replace(/[(),%\s]/g, ""));
		return Number.isFinite(n) ? n : null;
	}
	return null;
}
/** HUD LAI hh1_* fields are sometimes 0–1 shares. */
function asPct(v) {
	if (v == null) return null;
	if (v >= 0 && v <= 1.5) return Math.round(v * 1e3) / 10;
	return v;
}
function pick$1(attrs, keys) {
	if (!attrs) return null;
	for (const key of keys) {
		const hit = str$1(attrs[key]);
		if (hit) return hit;
	}
	return null;
}
function yn(v) {
	const s = str$1(v);
	return s === "Y" || s === "1" || s === "true" || s === "T";
}
async function getJson$1(url, timeoutMs = 12e3) {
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
async function getText(url, timeoutMs = 2e4) {
	const ctrl = new AbortController();
	const t = setTimeout(() => ctrl.abort(), timeoutMs);
	try {
		const res = await fetch(url, { signal: ctrl.signal });
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		return await res.text();
	} finally {
		clearTimeout(t);
	}
}
function source$1(id, label, url, features, error, emptyNote) {
	if (error) return {
		id,
		label,
		url,
		status: "error",
		note: error
	};
	if (features === 0) return {
		id,
		label,
		url,
		status: "ok",
		note: emptyNote ?? "Not designated at this point"
	};
	return {
		id,
		label,
		url,
		status: "ok",
		note: `${features} feature${features === 1 ? "" : "s"}`
	};
}
async function queryHud(path, params, timeoutMs = 12e3) {
	try {
		const json = await getJson$1(`${HUD}/${path}/query?${new URLSearchParams({
			f: "json",
			returnGeometry: "false",
			resultRecordCount: "8",
			...params
		}).toString()}`, timeoutMs);
		if (json.error?.message) return {
			features: [],
			error: json.error.message
		};
		return { features: json.features ?? [] };
	} catch (error) {
		return {
			features: [],
			error: error instanceof Error ? error.message : "query_failed"
		};
	}
}
function pointGeom(lng, lat) {
	return JSON.stringify({
		x: lng,
		y: lat,
		spatialReference: { wkid: 4326 }
	});
}
function envelopeGeom(lng, lat, deg = .035) {
	return JSON.stringify({
		xmin: lng - deg,
		ymin: lat - deg,
		xmax: lng + deg,
		ymax: lat + deg,
		spatialReference: { wkid: 4326 }
	});
}
var COUNTY_METRO = {
	york: "York-Hanover, PA",
	adams: "Gettysburg, PA",
	lancaster: "Lancaster, PA",
	dauphin: "Harrisburg-Carlisle, PA",
	cumberland: "Harrisburg-Carlisle, PA",
	perry: "Harrisburg-Carlisle, PA",
	lebanon: "Lebanon, PA",
	franklin: "Chambersburg, PA",
	berks: "Reading, PA",
	lehigh: "Allentown-Bethlehem-Easton, PA-NJ",
	northampton: "Allentown-Bethlehem-Easton, PA-NJ",
	allegheny: "Pittsburgh, PA",
	philadelphia: "Philadelphia, PA (MSAD)"
};
function parseMetroHpi(text) {
	const rows = [];
	for (const line of text.split(/\r?\n/)) {
		if (!line || line.startsWith("metro") || line.startsWith("cbsa")) continue;
		const parts = line.split("	");
		if (parts.length < 5) continue;
		const metro = parts[0].replace(/^"|"$/g, "");
		const year = Number(parts[2]);
		const qtr = Number(parts[3]);
		const index = Number(parts[4]);
		if (!metro || !Number.isFinite(year) || !Number.isFinite(index)) continue;
		const yoy = num$1(parts[5]);
		rows.push({
			metro,
			year,
			qtr,
			index,
			yoy
		});
	}
	return rows;
}
async function loadMetroHpi() {
	const { value } = await cacheWrap("fhfa:hpi:metro:v1", TTL.hpi, async () => {
		const rows = parseMetroHpi(await getText(HPI_METRO, 45e3));
		if (rows.length < 1e3) throw new Error(`hpi_too_small ${rows.length}`);
		return rows;
	});
	return value;
}
function summarizeHpi(rows, metro) {
	const series = rows.filter((r) => r.metro === metro).sort((a, b) => a.year - b.year || a.qtr - b.qtr);
	const latest = series[series.length - 1];
	if (!latest) return {
		metro,
		period: null,
		index: null,
		yoy: null,
		qoq: null,
		fiveYear: null
	};
	const prev = series[series.length - 2];
	const five = series.find((r) => r.year === latest.year - 5 && r.qtr === latest.qtr);
	const qoq = prev ? (latest.index / prev.index - 1) * 100 : null;
	const fiveYear = five ? (latest.index / five.index - 1) * 100 : null;
	return {
		metro,
		period: `${latest.year} Q${latest.qtr}`,
		index: latest.index,
		yoy: latest.yoy,
		qoq,
		fiveYear
	};
}
async function fhfaForCounty(county) {
	try {
		const rows = await loadMetroHpi();
		const metro = COUNTY_METRO[(county ?? "").replace(/ County$/i, "").toLowerCase().trim()] ?? null;
		if (metro) return { fhfa: summarizeHpi(rows, metro) };
		const { value: pa } = await cacheWrap("fhfa:hpi:state:pa:v1", TTL.hpi, async () => {
			const text = await getText(HPI_STATE);
			const out = [];
			for (const line of text.split(/\r?\n/)) {
				const p = line.split("	");
				if (p[0] !== "PA") continue;
				const year = Number(p[1]);
				const qtr = Number(p[2]);
				const index = Number(p[3]);
				if (Number.isFinite(index)) out.push({
					year,
					qtr,
					index
				});
			}
			return out;
		});
		const latest = pa[pa.length - 1];
		const prev = pa[pa.length - 2];
		const five = pa.find((r) => latest && r.year === latest.year - 5 && r.qtr === latest.qtr);
		return { fhfa: {
			metro: "Pennsylvania (state purchase-only)",
			period: latest ? `${latest.year} Q${latest.qtr}` : null,
			index: latest?.index ?? null,
			yoy: latest && pa.length > 4 ? (latest.index / pa[pa.length - 5].index - 1) * 100 : null,
			qoq: latest && prev ? (latest.index / prev.index - 1) * 100 : null,
			fiveYear: latest && five ? (latest.index / five.index - 1) * 100 : null
		} };
	} catch (error) {
		return {
			fhfa: {
				metro: null,
				period: null,
				index: null,
				yoy: null,
				qoq: null,
				fiveYear: null
			},
			error: error instanceof Error ? error.message : "hpi_failed"
		};
	}
}
async function queryHudFhfa(lng, lat, tract, county) {
	const pt = {
		geometry: pointGeom(lng, lat),
		geometryType: "esriGeometryPoint",
		inSR: "4326",
		spatialRel: "esriSpatialRelIntersects"
	};
	const env = {
		geometry: envelopeGeom(lng, lat),
		geometryType: "esriGeometryEnvelope",
		inSR: "4326",
		spatialRel: "esriSpatialRelIntersects"
	};
	const qctUrl = `${HUD}/QUALIFIED_CENSUS_TRACTS_2026/FeatureServer/0`;
	const ddaUrl = `${HUD}/Difficult_Development_Areas_2026/FeatureServer/0`;
	const ozUrl = `${HUD}/Opportunity_Zones/FeatureServer/13`;
	const lihtcUrl = `${HUD}/LIHTC/FeatureServer/0`;
	const mfUrl = `${HUD}/HUD_Insured_Multifamily_Properties/FeatureServer/0`;
	const fhaUrl = `${HUD}/FHA_Insurance_in_Force_by_Tract/FeatureServer/0`;
	const hcvUrl = `${HUD}/Housing_Choice_Vouchers_by_Tract/FeatureServer/0`;
	const laiUrl = `${HUD}/Location_Affordability_Index_v3/FeatureServer/0`;
	const [qctQ, ddaQ, ozQ, lihtcQ, mfQ, fhaQ, hcvQ, laiQ, hpi] = await Promise.all([
		queryHud("QUALIFIED_CENSUS_TRACTS_2026/FeatureServer/0", {
			...pt,
			outFields: "GEOID,NAME,TRACT"
		}),
		queryHud("Difficult_Development_Areas_2026/FeatureServer/0", {
			...pt,
			outFields: "ZCTA5,DDA_CODE,DDA_TYPE,DDA_NAME"
		}),
		queryHud("Opportunity_Zones/FeatureServer/13", {
			...pt,
			outFields: "GEOID10,TRACT,STATE_NAME,Rural"
		}),
		queryHud("LIHTC/FeatureServer/0", {
			...env,
			outFields: "PROJECT,PROJ_ADD,PROJ_CTY,N_UNITS,LI_UNITS,YR_PIS,QCT,DDA",
			resultRecordCount: "6"
		}),
		queryHud("HUD_Insured_Multifamily_Properties/FeatureServer/0", {
			...env,
			outFields: "PROPERTY_NAME_TEXT,ADDRESS_LINE1_TEXT,STD_CITY,TOTAL_UNIT_COUNT,TOTAL_ASSISTED_UNIT_COUNT,IS_SEC8_IND,IS_INSURED_IND",
			resultRecordCount: "6"
		}),
		tract ? queryHud("FHA_Insurance_in_Force_by_Tract/FeatureServer/0", {
			where: `GEOID='${tract}'`,
			outFields: "GEOID,NAME,IIF_CNT,ORIG_MRTG_AMT_SUM,UNPD_BAL_SUM"
		}) : Promise.resolve({
			features: [],
			error: void 0
		}),
		tract ? queryHud("Housing_Choice_Vouchers_by_Tract/FeatureServer/0", {
			where: `GEOID='${tract}'`,
			outFields: "GEOID,HCV_PUBLIC,HCV_PUBLIC_PCT"
		}) : Promise.resolve({
			features: [],
			error: void 0
		}),
		tract ? queryHud("Location_Affordability_Index_v3/FeatureServer/0", {
			where: `GEOID='${tract}'`,
			outFields: "GEOID,median_hh_income,area_median_hh_income,hh1_h,hh1_t,hh1_ht,renter_occupied_hu,owner_occupied_hu,median_commute,pct_renter_occupied_hu"
		}) : Promise.resolve({
			features: [],
			error: void 0
		}),
		fhfaForCounty(county)
	]);
	const qct = qctQ.features[0]?.attributes;
	const dda = ddaQ.features[0]?.attributes;
	const oz = ozQ.features[0]?.attributes;
	const fha = fhaQ.features[0]?.attributes;
	const hcv = hcvQ.features[0]?.attributes;
	const lai = laiQ.features[0]?.attributes;
	return {
		housing: {
			tract,
			qct2026: qctQ.features.length > 0,
			qctName: pick$1(qct, ["NAME", "GEOID"]),
			dda2026: ddaQ.features.length > 0,
			ddaName: pick$1(dda, ["DDA_NAME"]),
			ddaType: pick$1(dda, ["DDA_TYPE"]),
			opportunityZone: ozQ.features.length > 0,
			ozRural: oz ? yn(oz.Rural) || str$1(oz.Rural) === "Yes" : null,
			fhaIifCount: num$1(fha?.IIF_CNT),
			fhaOrigSum: num$1(fha?.ORIG_MRTG_AMT_SUM),
			fhaUpbSum: num$1(fha?.UNPD_BAL_SUM),
			hcvCount: num$1(hcv?.HCV_PUBLIC),
			hcvPct: num$1(hcv?.HCV_PUBLIC_PCT),
			laiMedianIncome: num$1(lai?.median_hh_income),
			laiAmi: num$1(lai?.area_median_hh_income),
			laiHousingPct: asPct(num$1(lai?.hh1_h)),
			laiTransportPct: asPct(num$1(lai?.hh1_t)),
			laiHtPct: asPct(num$1(lai?.hh1_ht)),
			laiRenterPct: asPct(num$1(lai?.pct_renter_occupied_hu)),
			laiCommute: num$1(lai?.median_commute),
			lihtcNearby: lihtcQ.features.map((f) => ({
				name: pick$1(f.attributes, ["PROJECT"]) ?? "LIHTC property",
				address: pick$1(f.attributes, ["PROJ_ADD"]) ?? "",
				city: pick$1(f.attributes, ["PROJ_CTY"]),
				units: num$1(f.attributes.N_UNITS),
				liUnits: num$1(f.attributes.LI_UNITS),
				yearPis: pick$1(f.attributes, ["YR_PIS"])
			})),
			hudMfNearby: mfQ.features.map((f) => ({
				name: pick$1(f.attributes, ["PROPERTY_NAME_TEXT"]) ?? "HUD multifamily",
				address: pick$1(f.attributes, ["ADDRESS_LINE1_TEXT"]) ?? "",
				units: num$1(f.attributes.TOTAL_UNIT_COUNT),
				assisted: num$1(f.attributes.TOTAL_ASSISTED_UNIT_COUNT),
				sec8: yn(f.attributes.IS_SEC8_IND),
				insured: yn(f.attributes.IS_INSURED_IND)
			})),
			fhfa: hpi.fhfa
		},
		sources: [
			source$1("hud-qct", "HUD 2026 Qualified Census Tracts", qctUrl, qctQ.features.length, qctQ.error, "Not a 2026 QCT"),
			source$1("hud-dda", "HUD 2026 Difficult Development Areas", ddaUrl, ddaQ.features.length, ddaQ.error, "Not a 2026 DDA"),
			source$1("hud-oz", "HUD Opportunity Zones", ozUrl, ozQ.features.length, ozQ.error, "Not an Opportunity Zone"),
			source$1("hud-lihtc", "HUD LIHTC properties (~2 mi)", lihtcUrl, lihtcQ.features.length, lihtcQ.error, "No LIHTC within ~2 miles"),
			source$1("hud-mf", "HUD insured multifamily (~2 mi)", mfUrl, mfQ.features.length, mfQ.error, "No HUD-insured MF within ~2 miles"),
			source$1("hud-fha-iif", "HUD FHA insurance in force (tract)", fhaUrl, fhaQ.features.length, fhaQ.error, tract ? "No FHA IIF row for this tract" : "Need census tract"),
			source$1("hud-hcv", "HUD Housing Choice Vouchers (tract)", hcvUrl, hcvQ.features.length, hcvQ.error, "No HCV row for this tract"),
			source$1("hud-lai", "HUD Location Affordability Index v3", laiUrl, laiQ.features.length, laiQ.error, "No LAI row for this tract"),
			source$1("fhfa-hpi", "FHFA House Price Index (all-transactions metro)", HPI_METRO, hpi.fhfa.index != null ? 1 : 0, hpi.error, "Metro series not in file"),
			source$1("fhfa-pudb", "FHFA Public Use Database (GSE tape)", "https://www.fhfa.gov/data/pudb", 0, void 0, "Annual download — not a live loan API")
		]
	};
}
var PASDA = "https://mapservices.pasda.psu.edu/server/rest/services/pasda";
var PARCELS = "https://apps.pasda.psu.edu/arcgis/rest/services/PA_Parcels/MapServer/1";
var CENSUS = "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress";
var SODA_INCOME = "https://data.pa.gov/resource/6npu-erdk.json";
var SODA_POP = "https://data.pa.gov/resource/hv5f-e4e3.json";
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
function areaSqFt(rings) {
	if (!rings?.length) return null;
	let area = 0;
	for (const ring of rings) for (let i = 0; i < ring.length - 1; i++) area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
	const m2 = Math.abs(area) / 2;
	if (m2 < 1) return null;
	return Math.round(m2 * 10.76391041671);
}
async function getJson(url, timeoutMs = 14e3) {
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
function pointParams(lng, lat, extra = {}) {
	const geometry = JSON.stringify({
		x: lng,
		y: lat,
		spatialReference: { wkid: 4326 }
	});
	return new URLSearchParams({
		f: "json",
		geometry,
		geometryType: "esriGeometryPoint",
		inSR: "4326",
		spatialRel: "esriSpatialRelIntersects",
		returnGeometry: extra.returnGeometry ?? "false",
		outFields: extra.outFields ?? "*",
		resultRecordCount: extra.resultRecordCount ?? "8",
		...extra
	}).toString();
}
async function queryLayer(url, lng, lat, extra = {}, timeoutMs = 12e3) {
	try {
		const json = await getJson(`${url}/query?${pointParams(lng, lat, extra)}`, timeoutMs);
		if (json.error?.message) return {
			features: [],
			error: json.error.message
		};
		return { features: json.features ?? [] };
	} catch (error) {
		return {
			features: [],
			error: error instanceof Error ? error.message : "query_failed"
		};
	}
}
function source(id, label, url, features, error) {
	if (error) return {
		id,
		label,
		url,
		status: "error",
		note: error
	};
	if (features === 0) return {
		id,
		label,
		url,
		status: "empty",
		note: "No feature at this point"
	};
	return {
		id,
		label,
		url,
		status: "ok",
		note: `${features} feature${features === 1 ? "" : "s"}`
	};
}
async function underwritePa(input) {
	let lat = input.lat;
	let lng = input.lng;
	let matchedAddress = input.address?.trim() || "";
	const query = matchedAddress || `${lat},${lng}`;
	if (lat === void 0 || lng === void 0) {
		if (!matchedAddress) throw new Error("Provide a Pennsylvania address");
		const match = (await getJson(`${CENSUS}?${new URLSearchParams({
			address: matchedAddress,
			benchmark: "Public_AR_Current",
			format: "json"
		}).toString()}`)).result?.addressMatches?.[0];
		if (!match) throw new Error("Address not found. Try a full PA street address with city and ZIP.");
		const state = match.addressComponents?.state?.toUpperCase();
		if (state && state !== "PA" && state !== "PENNSYLVANIA") throw new Error(`PASDA coverage is Pennsylvania only (matched ${match.matchedAddress}).`);
		lng = match.coordinates.x;
		lat = match.coordinates.y;
		matchedAddress = match.matchedAddress;
	}
	if (lat === void 0 || lng === void 0) throw new Error("Missing coordinates");
	const nriFields = [
		"NRI_ID",
		"COUNTY",
		"TRACT",
		"TRACTFIPS",
		"POPULATION",
		"BUILDVALUE",
		"RISK_SCORE",
		"RISK_RATNG",
		"EAL_VALT",
		"EAL_RATNG",
		"SOVI_SCORE",
		"SOVI_RATNG",
		"RESL_SCORE",
		"RESL_RATNG",
		"RFLD_RISKR",
		"LNDS_RISKR",
		"WFIR_RISKR",
		"TRND_RISKR",
		"SWND_RISKR",
		"HWAV_RISKR",
		"ERQK_RISKR"
	].join(",");
	const nearby = {
		distance: "150",
		units: "esriSRUnit_Meter",
		returnGeometry: "false"
	};
	const [parcelQ, floodQ, soilQ, wetQ, muniQ, schoolQ, mineQ, wellQ, tankQ, oilQ, ejQ, ms4Q, nriQ, urbanQ, phillyDorQ, historicQ] = await Promise.all([
		queryLayer(PARCELS, lng, lat, {
			returnGeometry: "true",
			outSR: "3857",
			outFields: "PIN,Source,Date,Shape_Area"
		}, 8e3),
		queryLayer(`${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`, lng, lat, { outFields: "FLD_ZONE,ZONE_SUBTY,SFHA_TF,STATIC_BFE" }),
		queryLayer(`${PASDA}/Soils_PA/MapServer/0`, lng, lat, { outFields: "MUSYM,MUKEY,AREASYMBOL" }),
		queryLayer(`${PASDA}/NWI2009/MapServer/4`, lng, lat, { outFields: "ATTRIBUTE,WETLAND_TY,ACRES" }),
		queryLayer(`${PASDA}/PennDOT/MapServer/10`, lng, lat, { outFields: "COUNTY_NAM,MUNICIPAL1,CLASS_OF_M,GEOID" }),
		queryLayer(`${PASDA}/PennDOT/MapServer/11`, lng, lat, { outFields: "SCHOOL_NAM,SCHOOL_DIS,CTY_NAME,IU_NAME" }),
		queryLayer(`${PASDA}/DEP2/MapServer/1`, lng, lat, { outFields: "*" }),
		queryLayer(`${PASDA}/DEP2/MapServer/10`, lng, lat, nearby),
		queryLayer(`${PASDA}/DEP2/MapServer/20`, lng, lat, nearby),
		queryLayer(`${PASDA}/PADEP_HistoricOilGasWells/MapServer/0`, lng, lat, nearby),
		queryLayer(`${PASDA}/DEP2/MapServer/19`, lng, lat, { outFields: "*" }),
		queryLayer(`${PASDA}/DEP2/MapServer/12`, lng, lat, { outFields: "*" }),
		queryLayer(`${PASDA}/FEMA_NationalRiskIndex/MapServer/0`, lng, lat, { outFields: nriFields }),
		queryLayer(`${PASDA}/PennDOT/MapServer/14`, lng, lat, { outFields: "*" }),
		queryLayer(`${PASDA}/CityPhilly/MapServer/14`, lng, lat, { outFields: "*" }),
		queryLayer(`${PASDA}/CityPhilly/MapServer/21`, lng, lat, { outFields: "*" })
	]);
	const parcelFeat = parcelQ.features[0];
	const lotSf = areaSqFt(parcelFeat?.geometry?.rings);
	const muni = muniQ.features[0]?.attributes;
	const countyName = pick(muni, ["COUNTY_NAM", "COUNTY"]);
	const school = schoolQ.features[0]?.attributes;
	const floodHits = floodQ.features.map((f) => f.attributes);
	const sfha = floodHits.find((a) => str(a.SFHA_TF) === "T") ?? floodHits[0];
	const nri = nriQ.features[0]?.attributes;
	const philly = phillyDorQ.features[0]?.attributes;
	const wet = wetQ.features[0]?.attributes;
	const soil = soilQ.features[0]?.attributes;
	const tractRaw = pick(nri, [
		"TRACTFIPS",
		"TRACT",
		"NRI_ID"
	]);
	const tractDigits = (tractRaw ?? "").replace(/\D/g, "");
	const tract = tractDigits.length >= 11 ? tractDigits.slice(-11) : tractRaw;
	const hudP = queryHudFhfa(lng, lat, tract, countyName);
	const countyFips = tractDigits.length >= 11 ? tractDigits.slice(0, 5) : tractDigits.length === 5 ? tractDigits : null;
	const femaP = queryFemaMsc(lng, lat, matchedAddress, {
		countyName,
		municipality: pick(muni, ["MUNICIPAL1"]),
		countyFips
	});
	const usgsP = queryUsgsSite(lng, lat);
	const macroP = loadMacroTape();
	let income;
	let pop;
	let incomeErr;
	let popErr;
	if (countyName) {
		const county = countyName.replace(/ County$/i, "").replace(/[^A-Za-z\s-]/g, "");
		try {
			income = (await getJson(`${SODA_INCOME}?${new URLSearchParams({
				$where: `upper(county) like '%${county.toUpperCase()}%'`,
				$order: "year DESC",
				$limit: "1"
			}).toString()}`))[0];
		} catch (error) {
			incomeErr = error instanceof Error ? error.message : "soda_income_failed";
		}
		try {
			pop = (await getJson(`${SODA_POP}?${new URLSearchParams({
				$where: `upper(county_name)='${county.toUpperCase()}'`,
				$order: "as_of_date DESC",
				$limit: "1"
			}).toString()}`))[0];
		} catch (error) {
			popErr = error instanceof Error ? error.message : "soda_pop_failed";
		}
	}
	const popCount = num(income?.population);
	const below = num(income?.pop_belowpoverty);
	const povertyRate = popCount && below !== null ? below / popCount * 100 : null;
	const flags = [];
	const sfhaFlag = str(sfha?.SFHA_TF) === "T";
	if (wetQ.features.length) flags.push(`NWI wetland on parcel (${pick(wet, ["WETLAND_TY", "ATTRIBUTE"]) ?? "present"})`);
	if (mineQ.features.length) flags.push("DEP digitized underground mined area");
	if (wellQ.features.length) flags.push(`${wellQ.features.length} conservation well(s) within 150 m`);
	if (tankQ.features.length) flags.push(`${tankQ.features.length} inactive storage tank(s) within 150 m`);
	if (oilQ.features.length) flags.push(`${oilQ.features.length} historic oil/gas well(s) within 150 m`);
	if (ejQ.features.length) flags.push("DEP Environmental Justice area (2015)");
	if (ms4Q.features.length) flags.push("MS4 stormwater municipality — parcel-based stormwater likely");
	if (historicQ.features.length) flags.push("Philadelphia National Register historic site");
	const { housing, sources: hudSources } = await hudP;
	const { msc, sources: femaSources } = await femaP;
	const { usgs, sources: usgsSources } = await usgsP;
	const macro = await macroP;
	const pasdaZone = pick(sfha, ["FLD_ZONE"]);
	const pasdaSfha = sfhaFlag;
	const zone = msc.zone ?? pasdaZone;
	const subtype = msc.subtype ?? pick(sfha, ["ZONE_SUBTY"]);
	const inSfha = msc.zone != null ? msc.sfha : pasdaSfha;
	const bfe = msc.staticBfe ?? (() => {
		const v = num(sfha?.STATIC_BFE);
		return v !== null && v > -100 ? v : null;
	})();
	if (housing.qct2026) flags.push(`HUD 2026 Qualified Census Tract${housing.qctName ? ` (${housing.qctName})` : ""} — LIHTC 30% eligible-basis boost`);
	if (housing.dda2026) flags.push(`HUD 2026 Difficult Development Area${housing.ddaName ? ` · ${housing.ddaName}` : ""} — LIHTC 30% eligible-basis boost`);
	if (housing.opportunityZone) flags.push("Qualified Opportunity Zone (HUD GIS)");
	if (housing.laiHtPct != null && housing.laiHtPct >= 45) flags.push(`HUD LAI housing+transport ${housing.laiHtPct.toFixed(0)}% of income for a typical household (45% is the affordability screen)`);
	if (msc.sfha) flags.push(`Official NFHL SFHA zone ${msc.zone ?? ""}`.trim());
	else if (pasdaSfha) flags.push(`PASDA FEMA SFHA flood zone ${pasdaZone ?? ""}`.trim());
	if (msc.floodway) flags.push("FEMA floodway on NFHL (official)");
	if (msc.lomaCase) flags.push(`LOMA on file (${msc.lomaCase})`);
	if (msc.lomrCase) flags.push(`LOMR on file (${msc.lomrCase})`);
	if (msc.nfipParticipating === false) flags.push("Community not participating in NFIP");
	if (msc.penetrationSfha != null && msc.sfha && msc.penetrationSfha < 40) flags.push(`County NFIP take-up in SFHA only ${msc.penetrationSfha.toFixed(0)}% — insurance availability/cost`);
	const recentDisaster = msc.disasters.find((d) => (d.fy ?? 0) >= (/* @__PURE__ */ new Date()).getFullYear() - 5);
	if (recentDisaster) flags.push(`FEMA ${recentDisaster.type ?? "disaster"}: ${recentDisaster.title} (${recentDisaster.date?.slice(0, 4) ?? recentDisaster.fy})`);
	if (usgs.nlcdCode === 90 || usgs.nlcdCode === 95) flags.push(`NLCD ${usgs.nlcdClass ?? "wetland"} at pin`);
	if (usgs.nlcdCode === 11) flags.push("NLCD open water at pin");
	const sources = [
		source("parcels", "PASDA Pennsylvania Parcels", PARCELS, parcelQ.features.length, parcelQ.error),
		source("flood", "PASDA FEMA National Flood Hazard Layer (PA)", `${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`, floodQ.features.length, floodQ.error),
		source("soils", "PASDA gSSURGO soils", `${PASDA}/Soils_PA/MapServer/0`, soilQ.features.length, soilQ.error),
		source("nwi", "PASDA National Wetlands Inventory (PA)", `${PASDA}/NWI2009/MapServer/4`, wetQ.features.length, wetQ.error),
		source("muni", "PASDA / PennDOT municipalities", `${PASDA}/PennDOT/MapServer/10`, muniQ.features.length, muniQ.error),
		source("schools", "PASDA / PennDOT school districts", `${PASDA}/PennDOT/MapServer/11`, schoolQ.features.length, schoolQ.error),
		source("mines", "PASDA DEP digitized mined areas", `${PASDA}/DEP2/MapServer/1`, mineQ.features.length, mineQ.error),
		source("wells", "PASDA DEP conservation wells", `${PASDA}/DEP2/MapServer/10`, wellQ.features.length, wellQ.error),
		source("tanks", "PASDA DEP inactive storage tanks", `${PASDA}/DEP2/MapServer/20`, tankQ.features.length, tankQ.error),
		source("oilgas", "PASDA DEP historic oil & gas wells", `${PASDA}/PADEP_HistoricOilGasWells/MapServer/0`, oilQ.features.length, oilQ.error),
		source("ej", "PASDA DEP Environmental Justice 2015", `${PASDA}/DEP2/MapServer/19`, ejQ.features.length, ejQ.error),
		source("ms4", "PASDA DEP MS4 municipalities", `${PASDA}/DEP2/MapServer/12`, ms4Q.features.length, ms4Q.error),
		source("nri", "PASDA FEMA National Risk Index", `${PASDA}/FEMA_NationalRiskIndex/MapServer/0`, nriQ.features.length, nriQ.error),
		source("urban", "PASDA / PennDOT urban areas", `${PASDA}/PennDOT/MapServer/14`, urbanQ.features.length, urbanQ.error),
		source("philly-dor", "PASDA Philadelphia DOR parcels", `${PASDA}/CityPhilly/MapServer/14`, phillyDorQ.features.length, phillyDorQ.error),
		source("income", "data.pa.gov ACS income & poverty (county)", SODA_INCOME, income ? 1 : 0, incomeErr),
		source("population", "data.pa.gov Census population estimates (county)", SODA_POP, pop ? 1 : 0, popErr),
		...hudSources,
		...femaSources,
		...usgsSources,
		...macro.sources
	];
	return {
		query,
		matchedAddress,
		lat,
		lng,
		parcel: {
			pin: pick(parcelFeat?.attributes, ["PIN"]) ?? pick(philly, [
				"PIN",
				"PARCEL",
				"PARCEL_ID",
				"MAPREG"
			]),
			source: pick(parcelFeat?.attributes, ["Source"]),
			date: pick(parcelFeat?.attributes, ["Date"]),
			lotSf,
			lotAcres: lotSf ? Math.round(lotSf / 43560 * 1e3) / 1e3 : null,
			owner: pick(philly, [
				"OWNER1",
				"OWNER",
				"OWN1",
				"NAM1"
			]),
			situs: pick(philly, [
				"ADDR_SOURCE",
				"ADDRESS",
				"SITE_ADDR",
				"PROP_ADDR",
				"LOCATION"
			])
		},
		jurisdiction: {
			county: countyName,
			municipality: pick(muni, ["MUNICIPAL1"]),
			class: pick(muni, ["CLASS_OF_M"]),
			schoolDistrict: pick(school, ["SCHOOL_NAM", "SCHOOL_DIS"]),
			urban: urbanQ.features.length > 0
		},
		flood: {
			zone,
			subtype,
			sfha: inSfha,
			bfe,
			floodway: msc.floodway,
			firmPanel: msc.firmPanel,
			firmEffective: msc.firmEffective,
			mscHref: msc.mscSearchHref
		},
		soils: {
			musym: pick(soil, ["MUSYM"]),
			mukey: pick(soil, ["MUKEY"]),
			areasymbol: pick(soil, ["AREASYMBOL"])
		},
		wetlands: {
			present: wetQ.features.length > 0,
			type: pick(wet, ["WETLAND_TY"]),
			code: pick(wet, ["ATTRIBUTE"]),
			acres: num(wet?.ACRES)
		},
		mining: {
			underground: mineQ.features.length > 0,
			wellsNearby: wellQ.features.length,
			tanksNearby: tankQ.features.length,
			oilGasNearby: oilQ.features.length
		},
		environment: {
			ejArea: ejQ.features.length > 0,
			ms4: ms4Q.features.length > 0,
			historic: historicQ.features.length > 0
		},
		risk: {
			tract: pick(nri, ["TRACT", "TRACTFIPS"]),
			score: num(nri?.RISK_SCORE),
			rating: pick(nri, ["RISK_RATNG"]),
			eal: num(nri?.EAL_VALT),
			sovi: pick(nri, ["SOVI_RATNG"]),
			resilience: pick(nri, ["RESL_RATNG"]),
			riverineFlood: pick(nri, ["RFLD_RISKR"]),
			landslide: pick(nri, ["LNDS_RISKR"]),
			wildfire: pick(nri, ["WFIR_RISKR"]),
			buildingValue: num(nri?.BUILDVALUE),
			population: num(nri?.POPULATION)
		},
		market: {
			medianHouseholdIncome: num(income?.median_household_income),
			perCapitaIncome: num(income?.per_capita_income),
			povertyRate,
			countyPopulation: num(pop?.population) ?? popCount,
			year: pick(income, ["year"]) ?? pick(pop, ["as_of_date", "date_description"])
		},
		housing,
		femaMsc: msc,
		usgs,
		macro,
		sources,
		flags
	};
}
var underwriteAddress_createServerFn_handler = createServerRpc({
	id: "59a9d0789e3fde1b11f79a49bfe2474e1cfe898ca90c7b2fd44c9c0a335a6070",
	name: "underwriteAddress",
	filename: "src/lib/ai.functions.ts"
}, (opts) => underwriteAddress.__executeServer(opts));
var underwriteAddress = createServerFn({ method: "POST" }).validator((input) => input).handler(underwriteAddress_createServerFn_handler, async ({ data }) => {
	return underwritePa(data);
});
var askArchitect_createServerFn_handler = createServerRpc({
	id: "6924ef1314e4fc362c707f6a1aefa4397f16a4e85629ab8f132a555959a6e281",
	name: "askArchitect",
	filename: "src/lib/ai.functions.ts"
}, (opts) => askArchitect.__executeServer(opts));
var askArchitect = createServerFn({ method: "POST" }).validator((input) => input).handler(askArchitect_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: true,
		demo: true,
		text: ""
	};
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			temperature: .4,
			max_tokens: 900,
			messages: [{
				role: "system",
				content: `${SYSTEM_PROMPT}${data.context ? `\n${data.context}` : ""}`
			}, ...data.messages.filter((m) => m.role === "user" || m.role === "assistant")]
		})
	});
	if (!res.ok) return {
		ok: false,
		demo: false,
		error: `xAI API error ${res.status}`,
		text: ""
	};
	return {
		ok: true,
		demo: false,
		text: (await res.json()).choices?.[0]?.message?.content ?? ""
	};
});
//#endregion
export { askArchitect_createServerFn_handler, underwriteAddress_createServerFn_handler };
