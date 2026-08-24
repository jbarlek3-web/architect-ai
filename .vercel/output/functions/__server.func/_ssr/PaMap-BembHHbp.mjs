import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { a as Canvas, at as PlaneGeometry, c as useThree, i as Line, o as useFrame, pt as SRGBColorSpace, r as MapControls, vt as Texture, xt as Vector3 } from "../_libs/@react-three/drei+[...].mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as DILIGENCE_SITES } from "./diligence-D33fAJiy.mjs";
import { a as project, n as WEST_YORK, o as unproject, t as PA_BOUNDS } from "./geo-BLwLlp12.mjs";
import { d as useAppState, l as createSsrRpc, m as KNOWLEDGE_DEALS } from "./router-Cz4Z4B9v2.mjs";
import { n as DEFAULT_LAYERS } from "./map-Djnqsb5M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PaMap-BembHHbp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var getTerrainGrid = createServerFn({ method: "GET" }).handler(createSsrRpc("e57a61844eb4c426b4389689a187c595b8c261f79bcfe144da3f106d58c53ec4"));
var getMapViewport = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("ccb5ee3bed0d32108f5dacf98f6cbeabece040f45d72eac0c4fdec4b10f5e42a"));
var identifyMapParcel = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("d63d9f18d2ce5cf812f8a448b9d1f6c6e8661b6c9f9a338189e9be821c2c4411"));
var getTileCacheStats = createServerFn({ method: "GET" }).handler(createSsrRpc("8a74428ae4ed4460c1f034f125afb6cf32fc489f4dd01663d3ebee8e2b434542"));
function quantizeBbox(b, zoom) {
	const step = zoom >= 15 ? .008 : zoom >= 13 ? .016 : zoom >= 11 ? .04 : .1;
	const q = (n) => Math.floor(n / step) * step;
	return {
		west: q(b.west),
		south: q(b.south),
		east: q(b.east) + step,
		north: q(b.north) + step,
		zoom
	};
}
var EXAG = 3.2;
function elevAt(grid, lng, lat) {
	const u = (lng - grid.west) / (grid.east - grid.west);
	const v = (grid.north - lat) / (grid.north - grid.south);
	const c = Math.max(0, Math.min(grid.cols - 1, Math.round(u * (grid.cols - 1))));
	const r = Math.max(0, Math.min(grid.rows - 1, Math.round(v * (grid.rows - 1))));
	return grid.heights[r * grid.cols + c] ?? 180;
}
function loadEsriTexture(bbox, topo, onReady) {
	const service = topo ? "World_Topo_Map" : "World_Imagery";
	const img = new Image();
	img.crossOrigin = "anonymous";
	img.onload = () => {
		const tex = new Texture(img);
		tex.colorSpace = SRGBColorSpace;
		tex.anisotropy = 8;
		tex.needsUpdate = true;
		onReady(tex);
	};
	const w = 2048;
	const h = Math.max(768, Math.round(w * (bbox.north - bbox.south) / (bbox.east - bbox.west)));
	img.src = `https://server.arcgisonline.com/ArcGIS/rest/services/${service}/MapServer/export?bbox=${bbox.west},${bbox.south},${bbox.east},${bbox.north}&bboxSR=4326&imageSR=4326&size=${w},${Math.min(h, 1536)}&format=jpg&f=image`;
	return () => {
		img.onload = null;
	};
}
function TerrainMesh({ grid, texture, onPick }) {
	const geom = (0, import_react.useMemo)(() => {
		const g = new PlaneGeometry(1, 1, grid.cols - 1, grid.rows - 1);
		const pos = g.attributes.position;
		for (let i = 0; i < pos.count; i++) {
			const col = i % grid.cols;
			const row = Math.floor(i / grid.cols);
			const lng = grid.west + (grid.east - grid.west) * col / (grid.cols - 1);
			const lat = grid.north - (grid.north - grid.south) * row / (grid.rows - 1);
			const [x, z] = project(lng, lat);
			const y = (grid.heights[row * grid.cols + col] ?? 180) * EXAG;
			pos.setXYZ(i, x, y, z);
		}
		g.computeVertexNormals();
		return g;
	}, [grid]);
	(0, import_react.useEffect)(() => () => geom.dispose(), [geom]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		geometry: geom,
		receiveShadow: true,
		onClick: (e) => {
			e.stopPropagation();
			const { lng, lat } = unproject(e.point.x, e.point.z);
			onPick(lng, lat);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			map: texture ?? void 0,
			color: texture ? "#ffffff" : "#4a5a48",
			roughness: .92,
			metalness: .02,
			side: 0
		})
	});
}
function closedRing(ring) {
	if (ring.length < 2) return ring;
	const a = ring[0];
	const b = ring[ring.length - 1];
	if (a[0] === b[0] && a[1] === b[1]) return ring;
	return [...ring, a];
}
/** GIS overlays are linework only. ShapeGeometry/Extrude on 28-pt PASDA rings
* self-intersects and earcut paints opaque gray slabs over the satellite. */
function PolyOutlines({ items, grid, color, yLift = 16, lineWidth = 1.2 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: items.map((poly) => poly.rings.slice(0, 2).map((raw, i) => {
		const ring = closedRing(raw);
		if (ring.length < 3) return null;
		const pts = ring.map(([lng, lat]) => {
			const [x, z] = project(lng, lat);
			return new Vector3(x, elevAt(grid, lng, lat) * EXAG + yLift, z);
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
			points: pts,
			color: poly.color ?? color,
			lineWidth,
			depthTest: true,
			transparent: true,
			opacity: .92
		}, `${poly.id}-${i}`);
	})) });
}
function LineSet({ items, grid, color, yLift }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: items.map((ln) => {
		if (ln.path.length < 2) return null;
		const pts = ln.path.map(([lng, lat]) => {
			const [x, z] = project(lng, lat);
			return new Vector3(x, elevAt(grid, lng, lat) * EXAG + yLift, z);
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
			points: pts,
			color,
			lineWidth: 1.4
		}, ln.id);
	}) });
}
function Pin({ lng, lat, grid, color = "#69ff87", emissive = "#3ce36a" }) {
	const [x, z] = project(lng, lat);
	const y = elevAt(grid, lng, lat) * EXAG + 24;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			y,
			z
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
			18,
			16,
			16
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color,
			emissive,
			emissiveIntensity: .8
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				40,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
				10,
				36,
				8
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#0052fe",
				emissive: "#0052fe",
				emissiveIntensity: .4
			})]
		})]
	});
}
function estimateZoom(dist) {
	if (dist > 16e4) return 7;
	if (dist > 7e4) return 9;
	if (dist > 28e3) return 11;
	if (dist > 12e3) return 13;
	if (dist > 4500) return 14;
	return 16;
}
/** One Esri export for the camera bbox — a tile grid leaves gray polygonal gaps when
* some XYZ requests 404/rate-limit, and those holes follow warped tile edges. */
function ViewImagery({ bbox, grid, topo, enabled, onPick }) {
	const q = (0, import_react.useMemo)(() => quantizeBbox(bbox, 13), [
		bbox.west,
		bbox.south,
		bbox.east,
		bbox.north
	]);
	const [tex, setTex] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!enabled) return;
		return loadEsriTexture({
			west: q.west,
			south: q.south,
			east: q.east,
			north: q.north
		}, topo, setTex);
	}, [
		q.west,
		q.south,
		q.east,
		q.north,
		topo,
		enabled
	]);
	const geom = (0, import_react.useMemo)(() => {
		const cols = 32;
		const rows = 20;
		const g = new PlaneGeometry(1, 1, cols, rows);
		const pos = g.attributes.position;
		for (let i = 0; i < pos.count; i++) {
			const col = i % 33;
			const row = Math.floor(i / 33);
			const lng = q.west + (q.east - q.west) * col / cols;
			const lat = q.north - (q.north - q.south) * row / rows;
			const [x, z] = project(lng, lat);
			pos.setXYZ(i, x, elevAt(grid, lng, lat) * EXAG + 4, z);
		}
		g.computeVertexNormals();
		return g;
	}, [
		q.west,
		q.south,
		q.east,
		q.north,
		grid
	]);
	(0, import_react.useEffect)(() => () => geom.dispose(), [geom]);
	if (!enabled || !tex) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		geometry: geom,
		renderOrder: 1,
		onClick: (e) => {
			e.stopPropagation();
			const { lng, lat } = unproject(e.point.x, e.point.z);
			onPick(lng, lat);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			map: tex,
			roughness: .94,
			metalness: 0,
			polygonOffset: true,
			polygonOffsetFactor: -2
		})
	});
}
function BoundsWatcher({ onBounds }) {
	const { camera, controls } = useThree();
	const last = (0, import_react.useRef)(0);
	useFrame(() => {
		const now = performance.now();
		if (now - last.current < 850) return;
		last.current = now;
		const target = controls?.target;
		const cx = target?.x ?? camera.position.x;
		const cz = target?.z ?? camera.position.z;
		const dist = target ? camera.position.distanceTo(target) : Math.max(800, camera.position.y);
		const half = Math.max(3200, Math.min(11e4, dist * Math.tan(camera.fov * Math.PI / 360) * 1.85));
		const a = unproject(cx - half, cz - half);
		const b = unproject(cx + half, cz + half);
		onBounds({
			west: Math.min(a.lng, b.lng),
			south: Math.min(a.lat, b.lat),
			east: Math.max(a.lng, b.lng),
			north: Math.max(a.lat, b.lat)
		}, estimateZoom(dist));
	});
	return null;
}
function Scene({ grid, texture, layers, viewport, onPick, hit, onBounds, camBbox, extraPins }) {
	const showGround = layers.terrain || layers.imagery || layers.topo;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
			attach: "background",
			args: ["#0b1014"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
			attach: "fog",
			args: [
				"#10161c",
				22e3,
				21e4
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
			"#c9d6e8",
			"#2a322c",
			.95
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .72 }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				8e4,
				14e4,
				4e4
			],
			intensity: 1.15,
			color: "#fff4e0"
		}),
		showGround ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TerrainMesh, {
			grid,
			texture: layers.imagery || layers.topo ? null : texture,
			onPick
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewImagery, {
			bbox: camBbox,
			grid,
			topo: layers.topo,
			enabled: layers.imagery || layers.topo,
			onPick
		}),
		viewport && layers.municipalities ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
			items: viewport.counties,
			grid,
			color: "#b7c4ff",
			yLift: 20,
			lineWidth: 1.35
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
			items: viewport.municipalities,
			grid,
			color: "#d7dce6",
			yLift: 16,
			lineWidth: 1.15
		})] }) : null,
		viewport && layers.flood ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
			items: viewport.flood,
			grid,
			color: "#3d8bff",
			yLift: 14,
			lineWidth: 1.45
		}) : null,
		viewport && layers.soils ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
			items: viewport.soils,
			grid,
			color: "#c4a574",
			yLift: 12
		}) : null,
		viewport && layers.zoning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
			items: viewport.zoning,
			grid,
			color: "#6ea8ff",
			yLift: 18,
			lineWidth: 1.5
		}) : null,
		viewport && layers.hydro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
				items: viewport.lakes,
				grid,
				color: "#4db2ff",
				yLift: 13,
				lineWidth: 1.4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
				items: viewport.wetlands,
				grid,
				color: "#5dca8a",
				yLift: 13
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineSet, {
				items: viewport.streams,
				grid,
				color: "#4db2ff",
				yLift: 15
			})
		] }) : null,
		viewport && layers.roads ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineSet, {
			items: viewport.roads,
			grid,
			color: "#d6d2c8",
			yLift: 17
		}) : null,
		viewport && layers.rails ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineSet, {
			items: viewport.rails,
			grid,
			color: "#c9a227",
			yLift: 18
		}) : null,
		viewport && layers.parcels ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolyOutlines, {
			items: viewport.parcels,
			grid,
			color: "#69ff87",
			yLift: 19,
			lineWidth: 1.55
		}) : null,
		KNOWLEDGE_DEALS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			onClick: (e) => {
				e.stopPropagation();
				onPick(d.lng, d.lat);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
				lng: d.lng,
				lat: d.lat,
				grid,
				color: "#ffd166",
				emissive: "#c9a227"
			})
		}, d.id)),
		extraPins.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			onClick: (e) => {
				e.stopPropagation();
				onPick(d.lng, d.lat);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
				lng: d.lng,
				lat: d.lat,
				grid
			})
		}, d.id)),
		hit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
			lng: hit.lng,
			lat: hit.lat,
			grid
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoundsWatcher, { onBounds })
	] });
}
function PaMap({ layers = DEFAULT_LAYERS, onIdentify, onBusy, onCache }) {
	const { setMapFocus, mapFocus, customSites, setMapHit } = useAppState();
	const start = (0, import_react.useRef)(mapFocus ?? WEST_YORK);
	const [grid, setGrid] = (0, import_react.useState)(null);
	const [satTex, setSatTex] = (0, import_react.useState)(null);
	const [topoTex, setTopoTex] = (0, import_react.useState)(null);
	const [viewport, setViewport] = (0, import_react.useState)(null);
	const [hit, setHit] = (0, import_react.useState)(null);
	const [camBbox, setCamBbox] = (0, import_react.useState)({
		west: start.current.lng - .25,
		south: start.current.lat - .1,
		east: start.current.lng + .25,
		north: start.current.lat + .1
	});
	const loadOnce = (0, import_react.useRef)(false);
	const lastKey = (0, import_react.useRef)("");
	const extraPins = (0, import_react.useMemo)(() => {
		const seen = new Set(KNOWLEDGE_DEALS.map((d) => `${d.lat.toFixed(4)}:${d.lng.toFixed(4)}`));
		return [...DILIGENCE_SITES, ...customSites].filter((s) => {
			const k = `${s.lat.toFixed(4)}:${s.lng.toFixed(4)}`;
			if (seen.has(k)) return false;
			seen.add(k);
			return true;
		}).map((s) => ({
			id: s.id,
			lat: s.lat,
			lng: s.lng
		}));
	}, [customSites]);
	(0, import_react.useEffect)(() => {
		if (loadOnce.current) return;
		loadOnce.current = true;
		getTerrainGrid().then(setGrid);
		loadEsriTexture(PA_BOUNDS, false, setSatTex);
		loadEsriTexture(PA_BOUNDS, true, setTopoTex);
		if (!mapFocus) setMapFocus(WEST_YORK);
	}, [setMapFocus, mapFocus]);
	const onBounds = (0, import_react.useCallback)((bbox, zoom) => {
		setCamBbox(bbox);
		const q = quantizeBbox(bbox, zoom);
		const key = `${q.zoom}:${q.west.toFixed(3)}:${q.south.toFixed(3)}:${q.east.toFixed(3)}:${q.north.toFixed(3)}`;
		if (key === lastKey.current) return;
		lastKey.current = key;
		onBusy?.(true);
		getMapViewport({ data: q }).then((vp) => {
			setViewport(vp);
			getTileCacheStats().then((s) => {
				onCache?.(`PASDA ${s.hitRate}% hit · ${s.mem} keys · view export`);
			});
		}).finally(() => onBusy?.(false));
	}, [onBusy, onCache]);
	(0, import_react.useEffect)(() => {
		const s = start.current;
		onBounds({
			west: s.lng - .25,
			south: s.lat - .1,
			east: s.lng + .25,
			north: s.lat + .1
		}, 13);
	}, [onBounds]);
	async function onPick(lng, lat) {
		setMapFocus({
			lat,
			lng
		});
		onBusy?.(true);
		try {
			const report = await identifyMapParcel({ data: {
				lng,
				lat
			} });
			setHit(report);
			setMapHit(report);
			onIdentify(report);
		} catch {
			onIdentify(null);
		} finally {
			onBusy?.(false);
		}
	}
	(0, import_react.useEffect)(() => {
		if (!grid) return;
		const s = start.current;
		if (!KNOWLEDGE_DEALS.some((d) => Math.abs(d.lat - s.lat) < .002 && Math.abs(d.lng - s.lng) < .002)) return;
		onBusy?.(true);
		identifyMapParcel({ data: {
			lng: s.lng,
			lat: s.lat
		} }).then((report) => {
			setHit(report);
			setMapHit(report);
			onIdentify(report);
		}).finally(() => onBusy?.(false));
	}, [
		grid,
		onIdentify,
		onBusy,
		setMapHit
	]);
	const [tx, tz] = project(start.current.lng, start.current.lat);
	const texture = layers.topo ? topoTex : satTex;
	if (!grid) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 grid place-items-center bg-surface-container-lowest text-on-surface-variant font-mono text-xs",
		children: "Building Pennsylvania terrain…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		className: "absolute inset-0 z-0",
		dpr: [1, 1.5],
		gl: {
			antialias: true,
			toneMapping: 4
		},
		camera: {
			position: [
				tx + 1600,
				3800,
				tz + 2400
			],
			fov: 46,
			near: 12,
			far: 48e4
		},
		onCreated: ({ camera, gl }) => {
			camera.lookAt(tx, 180, tz);
			gl.toneMappingExposure = 1.08;
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, {
			grid,
			texture,
			layers,
			viewport,
			onPick,
			hit,
			onBounds,
			camBbox,
			extraPins
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapControls, {
			makeDefault: true,
			enableDamping: true,
			dampingFactor: .08,
			maxPolarAngle: Math.PI / 2.12,
			minDistance: 90,
			maxDistance: 24e4,
			target: [
				tx,
				160,
				tz
			]
		})]
	});
}
//#endregion
export { PaMap };
