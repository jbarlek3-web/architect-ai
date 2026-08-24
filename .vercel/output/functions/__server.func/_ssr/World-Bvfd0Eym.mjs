import { i as __toESM } from "../_runtime.mjs";
import { i as mulberry32 } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { a as Canvas, c as useThree, i as Line, n as OrbitControls, o as useFrame, xt as Vector3 } from "../_libs/@react-three/drei+[...].mjs";
import { a as HouseWindows, c as PbrMat, d as useHavenPbr, i as HouseDressing, l as UvBox, n as FourplexDressing, o as LotDressing, r as HavenSky, t as FacadeBuilding, u as WorldDressing } from "./HavenBuildings-FDWQ6_a4.mjs";
import { S as OPERATIONS_CAMERA, g as ASSETS, v as EXPLORER_CAMERA } from "./router-Cz4Z4B9v2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/World-Bvfd0Eym.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function poseFor(view, selected) {
	if (view === "operations") return OPERATIONS_CAMERA;
	if (selected && ASSETS[selected]) return ASSETS[selected].camera;
	if (view === "feasibility") return ASSETS.central.camera;
	if (view === "diligence") return ASSETS.central.camera;
	if (view === "residential") return ASSETS.elm.camera;
	if (view === "multifamily") return ASSETS.highland.camera;
	return EXPLORER_CAMERA;
}
function overlapsHero(x, z) {
	return [
		[
			ASSETS.central.world[0],
			ASSETS.central.world[2],
			18
		],
		[
			ASSETS.elm.world[0],
			ASSETS.elm.world[2],
			16
		],
		[
			ASSETS.highland.world[0],
			ASSETS.highland.world[2],
			20
		]
	].some(([hx, hz, r]) => Math.hypot(x - hx, z - hz) < r);
}
function generateFillers(count) {
	const rand = mulberry32(1205);
	const out = [];
	let i = 0;
	while (out.length < count && i < 400) {
		i += 1;
		const x = Math.round((rand() - .5) * 90);
		const z = Math.round((rand() - .5) * 90);
		if (Math.abs(x) % 20 < 6 || Math.abs(z) % 20 < 6) continue;
		if (overlapsHero(x, z)) continue;
		const tone = rand();
		out.push({
			x,
			z,
			cols: 1 + Math.floor(rand() * 3),
			rows: 1 + Math.floor(rand() * 2),
			stories: 1 + Math.floor(rand() * 4),
			kind: tone > .58 ? "factory" : "apt",
			tone
		});
	}
	return out;
}
function CameraRig({ pose, live }) {
	const { camera } = useThree();
	const look = (0, import_react.useRef)(new Vector3(...pose.target));
	const dest = (0, import_react.useRef)(new Vector3(...pose.position));
	const target = (0, import_react.useRef)(new Vector3(...pose.target));
	const until = (0, import_react.useRef)(0);
	const key = pose.position.join(",") + pose.target.join(",");
	(0, import_react.useEffect)(() => {
		until.current = performance.now() + 1800;
		dest.current.set(...pose.position);
		target.current.set(...pose.target);
	}, [
		key,
		pose.position,
		pose.target
	]);
	useFrame((_, delta) => {
		if (!live || performance.now() > until.current) return;
		const t = 1 - Math.exp(-4 * Math.min(delta, .1));
		camera.position.lerp(dest.current, t);
		look.current.lerp(target.current, t);
		camera.lookAt(look.current);
	});
	return null;
}
function VacantLot({ selected, onSelect }) {
	const [x, , z] = ASSETS.central.world;
	const mud = useHavenPbr("mud", [3, 4]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			0,
			z
		],
		onClick: (e) => {
			e.stopPropagation();
			onSelect();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				position: [
					0,
					.04,
					0
				],
				receiveShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [12, 18] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, {
					maps: mud,
					color: selected ? "#9aaa88" : "#c4b8a4"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
				points: [
					[
						-6,
						.08,
						-9
					],
					[
						6,
						.08,
						-9
					],
					[
						6,
						.08,
						9
					],
					[
						-6,
						.08,
						9
					],
					[
						-6,
						.08,
						-9
					]
				],
				color: selected ? "#3ce36a" : "#0052fe"
			}),
			[
				[-6, -9],
				[6, -9],
				[6, 9],
				[-6, 9]
			].map(([px, pz]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					px,
					.7,
					pz
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.18,
					1.4,
					.18
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#c6c6c9",
					emissive: selected ? "#3ce36a" : "#0052fe",
					emissiveIntensity: .6
				})]
			}, `${px}-${pz}`))
		]
	});
}
function House({ selected, onSelect }) {
	const [x, , z] = ASSETS.elm.world;
	const brick = useHavenPbr("brick", [1, 1]);
	const roof = useHavenPbr("roof", [1, 1]);
	const asphalt = useHavenPbr("asphalt", [2, 2]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			0,
			z
		],
		onClick: (e) => {
			e.stopPropagation();
			onSelect();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
				args: [
					8.2,
					6.2,
					7
				],
				maps: brick,
				position: [
					0,
					3.1,
					0
				],
				color: selected ? "#c4a894" : "#b08978",
				emissive: selected ? "#1d3a28" : "#1a1410",
				emissiveIntensity: selected ? .22 : .05,
				texel: 2.2
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HouseWindows, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
				args: [
					5.1,
					.18,
					7.45
				],
				maps: roof,
				position: [
					-1.85,
					7.15,
					0
				],
				rotation: [
					0,
					0,
					.52
				],
				texel: 1.5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
				args: [
					5.1,
					.18,
					7.45
				],
				maps: roof,
				position: [
					1.85,
					7.15,
					0
				],
				rotation: [
					0,
					0,
					-.52
				],
				texel: 1.5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
				args: [
					.7,
					1.4,
					.7
				],
				maps: brick,
				position: [
					-2.5,
					7.7,
					-1.8
				],
				texel: .8
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
				args: [
					3.2,
					2.6,
					3.6
				],
				maps: brick,
				position: [
					5.6,
					1.3,
					2.2
				],
				texel: 1.8,
				color: selected ? "#c4a894" : "#b08978"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				position: [
					6.5,
					.05,
					2
				],
				receiveShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [6, 4] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, { maps: asphalt })]
			})
		]
	});
}
function Fourplex({ selected, onSelect }) {
	const [x, , z] = ASSETS.highland.world;
	const concrete = useHavenPbr("concrete", [1, 1]);
	const asphalt = useHavenPbr("asphalt", [4, 4]);
	const roof = useHavenPbr("roof", [1, 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			0,
			z
		],
		onClick: (e) => {
			e.stopPropagation();
			onSelect();
		},
		children: [
			[
				[-4, -4],
				[4, -4],
				[-4, 4],
				[4, 4]
			].map(([ux, uz], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacadeBuilding, {
				cols: 2,
				rows: 2,
				stories: 2,
				kind: "apt",
				position: [
					ux,
					0,
					uz
				],
				selected,
				body: concrete,
				roof,
				color: selected ? "#d5dde6" : "#ffffff"
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				position: [
					0,
					.06,
					0
				],
				receiveShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [22, 22] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, {
					maps: asphalt,
					color: selected ? "#c8d4e4" : "#ffffff"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
				points: [
					[
						-11,
						.12,
						-11
					],
					[
						11,
						.12,
						-11
					],
					[
						11,
						.12,
						11
					],
					[
						-11,
						.12,
						11
					],
					[
						-11,
						.12,
						-11
					]
				],
				color: selected ? "#3ce36a" : "#0052fe"
			})
		]
	});
}
function FillerCity() {
	const fillers = (0, import_react.useMemo)(() => generateFillers(12), []);
	const brick = useHavenPbr("brick", [1, 1]);
	const concrete = useHavenPbr("concrete", [1, 1]);
	const roof = useHavenPbr("roof", [1, 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: fillers.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacadeBuilding, {
		cols: b.cols,
		rows: b.rows,
		stories: b.stories,
		kind: b.kind,
		position: [
			b.x,
			0,
			b.z
		],
		body: b.kind === "factory" ? brick : concrete,
		roof,
		color: b.kind === "factory" ? "#b08978" : "#e4e0d8"
	}, i)) });
}
function Roads() {
	const asphaltX = useHavenPbr("asphalt", [36, 1]);
	const asphaltZ = useHavenPbr("asphalt", [1, 36]);
	const segs = [];
	for (let i = -4; i <= 4; i++) segs.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		position: [
			0,
			.03,
			i * 20
		],
		receiveShadow: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [180, 2.6] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, { maps: asphaltX })]
	}, `x-${i}`), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		position: [
			i * 20,
			.031,
			0
		],
		receiveShadow: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [2.6, 180] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, { maps: asphaltZ })]
	}, `z-${i}`));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: segs });
}
function Ground() {
	const grass = useHavenPbr("grass", [28, 28]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		position: [
			0,
			0,
			0
		],
		receiveShadow: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [220, 220] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, {
			maps: grass,
			color: "#d5e0c8"
		})]
	});
}
function Scene({ selected, onSelect, gis }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
			attach: "background",
			args: ["#0c0f10"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
			attach: "fog",
			args: [
				"#14181c",
				90,
				220
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenSky, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
			"#8aa4c8",
			"#2a3038",
			.55
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", {
			intensity: .42,
			color: "#c5d0dc"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				40,
				70,
				28
			],
			intensity: 1.35,
			castShadow: true,
			color: "#f2f5ff",
			"shadow-mapSize": [1024, 1024],
			"shadow-bias": -25e-5,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("orthographicCamera", {
				attach: "shadow-camera",
				args: [
					-80,
					80,
					80,
					-80,
					1,
					200
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				-50,
				30,
				-20
			],
			intensity: .35,
			color: "#7ea0d0"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
			position: [
				2,
				8,
				6
			],
			intensity: selected === "central" ? 6 : 1.4,
			color: "#3ce36a",
			distance: 30
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
			position: [
				36,
				8,
				-22
			],
			intensity: selected === "elm" ? 6 : 1.4,
			color: "#b7c4ff",
			distance: 28
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
			position: [
				-30,
				10,
				26
			],
			intensity: selected === "highland" ? 8 : 2,
			color: "#0052fe",
			distance: 36
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ground, {}),
		gis ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("gridHelper", {
			args: [
				200,
				50,
				"#3d6ad4",
				"#2a3138"
			],
			position: [
				0,
				.01,
				0
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Roads, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FillerCity, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VacantLot, {
			selected: selected === "central",
			onSelect: () => onSelect("central")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {
			selected: selected === "elm",
			onSelect: () => onSelect("elm")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fourplex, {
			selected: selected === "highland",
			onSelect: () => onSelect("highland")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
			fallback: null,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldDressing, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LotDressing, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HouseDressing, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FourplexDressing, {})
			]
		})
	] });
}
function World({ view, selected, onSelect, gis, precision }) {
	const pose = poseFor(view, selected);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		className: "absolute inset-0 z-0",
		shadows: true,
		dpr: [1, 1.75],
		gl: {
			antialias: true,
			toneMapping: 4
		},
		onCreated: ({ gl }) => {
			gl.toneMappingExposure = .92;
		},
		camera: {
			position: pose.position,
			fov: 46,
			near: .1,
			far: 400
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, {
					selected,
					onSelect,
					gis
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraRig, {
				pose,
				live: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
				makeDefault: true,
				enableDamping: true,
				dampingFactor: precision ? .08 : .12,
				minPolarAngle: .28,
				maxPolarAngle: Math.PI / 2.15,
				minDistance: 12,
				maxDistance: 130,
				target: pose.target
			})
		]
	});
}
//#endregion
export { World };
