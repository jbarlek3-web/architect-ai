import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { a as Canvas, n as OrbitControls, t as Grid } from "../_libs/@react-three/drei+[...].mjs";
import { c as PbrMat, d as useHavenPbr, l as UvBox, r as HavenSky, s as MassingDressing } from "./HavenBuildings-FDWQ6_a4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Massing-X8na-l7w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function unitsFor(pack) {
	const n = Math.min(pack.tweaks.units, pack.acres > 10 ? 48 : pack.acres > 1 ? 28 : 8);
	const cols = Math.max(2, Math.round(Math.sqrt(n * 1.15)));
	const gap = pack.scheme.product === "SFR" ? 3.1 : 2.05;
	const w = pack.scheme.product === "SFR" ? 2.2 : pack.scheme.product === "MF" ? 3.6 : 1.7;
	const d = pack.scheme.product === "SFR" ? 2.6 : 2;
	const h = pack.scheme.stories * 1.35;
	const out = [];
	for (let i = 0; i < n; i += 1) {
		const col = i % cols;
		const row = Math.floor(i / cols);
		out.push({
			x: (col - cols / 2) * gap,
			z: (row - n / cols / 2) * (gap + .4),
			h,
			w,
			d
		});
	}
	return out;
}
function colorFor(scheme) {
	if (scheme === "a") return "#c8e6cf";
	if (scheme === "b") return "#c5ceea";
	return "#c9c4bc";
}
function MassingScene({ pack }) {
	const boxes = (0, import_react.useMemo)(() => unitsFor(pack), [pack]);
	const color = colorFor(pack.scheme.id);
	const tilt = pack.slope.avgPct / 100 * .9;
	const grass = useHavenPbr("grass", [8, 8]);
	const brick = useHavenPbr("brick", [1, 1]);
	const concrete = useHavenPbr("concrete", [1, 1]);
	const roof = useHavenPbr("roof", [1, 1]);
	const body = pack.scheme.product === "MF" ? concrete : brick;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
			attach: "background",
			args: ["#0c0f10"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenSky, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .5 }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				12,
				18,
				8
			],
			intensity: 1.45,
			castShadow: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("orthographicCamera", {
				attach: "shadow-camera",
				args: [
					-20,
					20,
					20,
					-20,
					1,
					60
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
			"#b7c4ff",
			"#191c1d",
			.28
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			rotation: [
				-tilt,
				0,
				0
			],
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					rotation: [
						-Math.PI / 2,
						0,
						0
					],
					position: [
						0,
						-.02,
						0
					],
					receiveShadow: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [80, 80] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, {
						maps: grass,
						color: "#c5d4b0"
					})]
				}),
				boxes.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
					position: [
						b.x,
						0,
						b.z
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
						args: [
							b.w,
							b.h,
							b.d
						],
						maps: body,
						position: [
							0,
							b.h / 2,
							0
						],
						color,
						texel: 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
						args: [
							b.w + .12,
							.12,
							b.d + .12
						],
						maps: roof,
						position: [
							0,
							b.h + .06,
							0
						],
						texel: 1.4,
						castShadow: false
					})]
				}, i)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: null,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MassingDressing, { product: pack.scheme.product })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
			infiniteGrid: true,
			fadeDistance: 48,
			sectionColor: "#323536",
			cellColor: "#282a2b",
			cellSize: 1,
			sectionSize: 6,
			position: [
				0,
				0,
				0
			]
		})
	] });
}
function Massing({ pack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		camera: {
			position: [
				14,
				11,
				16
			],
			fov: 40
		},
		dpr: [1, 1.75],
		shadows: true,
		gl: {
			antialias: true,
			alpha: true
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: null,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MassingScene, { pack })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
			enablePan: false,
			minDistance: 8,
			maxDistance: 42,
			maxPolarAngle: Math.PI / 2.15
		})]
	});
}
//#endregion
export { Massing };
