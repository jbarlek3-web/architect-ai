import { i as __toESM } from "../_runtime.mjs";
import { i as mulberry32 } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { _ as Color, c as useThree, f as Box3, ft as RepeatWrapping, p as BoxGeometry, pt as SRGBColorSpace, q as Mesh, s as useLoader, w as Group, yt as TextureLoader } from "../_libs/@react-three/drei+[...].mjs";
import { i as mergeGeometries, n as GLTFLoader, r as clone, t as RGBELoader } from "../_libs/three.mjs";
import { g as ASSETS } from "./router-Cz4Z4B9v2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/HavenBuildings-FDWQ6_a4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HAVEN = {
	hdr: "/polyhaven/hdr/kloofendal_1k.hdr",
	lamp: "/polyhaven/models/street_lamp_01/street_lamp_01_1k.gltf",
	lamp2: "/polyhaven/models/street_lamp_02/street_lamp_02_1k.gltf",
	car: "/polyhaven/models/covered_car/covered_car_1k.gltf",
	trash: "/polyhaven/models/metal_trash_can/metal_trash_can_1k.gltf",
	barrel: "/polyhaven/models/Barrel_01/Barrel_01_1k.gltf",
	fence: "/polyhaven/models/modular_chainlink_fence/modular_chainlink_fence_1k.gltf",
	picnic: "/polyhaven/models/wooden_picnic_table/wooden_picnic_table_1k.gltf",
	box: "/polyhaven/models/cardboard_box_01/cardboard_box_01_1k.gltf",
	plant: "/polyhaven/models/potted_plant_04/potted_plant_04_1k.gltf",
	grass: "/polyhaven/models/grass_medium_02/grass_medium_02_1k.gltf",
	fern: "/polyhaven/models/fern_02/fern_02_1k.gltf",
	stump: "/polyhaven/models/tree_stump_01/tree_stump_01_1k.gltf",
	crate: "/polyhaven/models/wooden_crate_01/wooden_crate_01_1k.gltf",
	crate2: "/polyhaven/models/wooden_crate_02/wooden_crate_02_1k.gltf",
	tyre: "/polyhaven/models/old_tyre/old_tyre_1k.gltf",
	power: "/polyhaven/models/power_box_01/power_box_01_1k.gltf",
	utility: "/polyhaven/models/utility_box_02/utility_box_02_1k.gltf",
	apt: "/polyhaven/models/modular_urban_apartments_facade/modular_urban_apartments_facade_1k.gltf",
	factory: "/polyhaven/models/modular_factory_facade/modular_factory_facade_1k.gltf",
	escape: "/polyhaven/models/modular_fire_escape/modular_fire_escape_1k.gltf",
	hydrant: "/polyhaven/models/fire_hydrant/fire_hydrant_1k.gltf",
	bench: "/polyhaven/models/modular_street_seating/modular_street_seating_1k.gltf",
	barrier: "/polyhaven/models/concrete_road_barrier/concrete_road_barrier_1k.gltf",
	ladder: "/polyhaven/models/wooden_ladder/wooden_ladder_1k.gltf",
	cement: "/polyhaven/models/cement_bag/cement_bag_1k.gltf",
	stone: "/polyhaven/models/stone_wall/stone_wall_1k.gltf",
	shutter: "/polyhaven/models/rollershutter_door/rollershutter_door_1k.gltf"
};
var TEX = {
	grass: "/polyhaven/tex/aerial_grass_rock",
	asphalt: "/polyhaven/tex/asphalt_02",
	brick: "/polyhaven/tex/red_brick_03",
	concrete: "/polyhaven/tex/concrete_layers_02",
	roof: "/polyhaven/tex/roof_09",
	mud: "/polyhaven/tex/brown_mud_dry",
	bark: "/polyhaven/tex/bark_brown_02"
};
function useHavenPbr(id, repeat = [1, 1]) {
	const base = TEX[id];
	const [mapSrc, norSrc, armSrc] = useLoader(TextureLoader, [
		`${base}/diff.jpg`,
		`${base}/nor.jpg`,
		`${base}/arm.jpg`
	]);
	const ru = repeat[0];
	const rv = repeat[1];
	const maps = (0, import_react.useMemo)(() => {
		const map = mapSrc.clone();
		const normalMap = norSrc.clone();
		const roughnessMap = armSrc.clone();
		return {
			map,
			normalMap,
			roughnessMap,
			metalnessMap: roughnessMap
		};
	}, [
		mapSrc,
		norSrc,
		armSrc
	]);
	(0, import_react.useLayoutEffect)(() => {
		maps.map.colorSpace = SRGBColorSpace;
		for (const t of [
			maps.map,
			maps.normalMap,
			maps.roughnessMap
		]) {
			t.wrapS = t.wrapT = RepeatWrapping;
			t.anisotropy = 8;
			t.repeat.set(ru, rv);
			t.needsUpdate = true;
		}
	}, [
		maps,
		ru,
		rv
	]);
	return maps;
}
function PbrMat({ maps, color = "#ffffff", emissive = "#000000", emissiveIntensity = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
		map: maps.map,
		normalMap: maps.normalMap,
		roughnessMap: maps.roughnessMap,
		metalnessMap: maps.metalnessMap,
		color,
		emissive,
		emissiveIntensity,
		roughness: 1,
		metalness: 1,
		envMapIntensity: .55
	});
}
function scaleBoxUVs(geo, w, h, d, texel) {
	const uv = geo.getAttribute("uv");
	const faces = [
		[d, h],
		[d, h],
		[w, d],
		[w, d],
		[w, h],
		[w, h]
	];
	for (let f = 0; f < 6; f++) {
		const su = faces[f][0] / texel;
		const sv = faces[f][1] / texel;
		for (let i = 0; i < 4; i++) {
			const idx = f * 4 + i;
			uv.setXY(idx, uv.getX(idx) * su, uv.getY(idx) * sv);
		}
	}
	uv.needsUpdate = true;
}
function UvBox({ args, maps, color, emissive, emissiveIntensity, texel = 2.4, position, rotation, receiveShadow, castShadow = true }) {
	const [w, h, d] = args;
	const geo = (0, import_react.useMemo)(() => {
		const g = new BoxGeometry(w, h, d);
		scaleBoxUVs(g, w, h, d, texel);
		return g;
	}, [
		w,
		h,
		d,
		texel
	]);
	(0, import_react.useEffect)(() => () => geo.dispose(), [geo]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		geometry: geo,
		position,
		rotation,
		castShadow,
		receiveShadow,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, {
			maps,
			color,
			emissive,
			emissiveIntensity
		})
	});
}
function HavenGltf({ src, position, rotation, scale = 1 }) {
	const gltf = useLoader(GLTFLoader, src);
	const cloned = (0, import_react.useMemo)(() => {
		const root = clone(gltf.scene);
		root.traverse((obj) => {
			const mesh = obj;
			if (mesh.isMesh) {
				mesh.castShadow = true;
				mesh.receiveShadow = true;
			}
		});
		return root;
	}, [gltf]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", {
		object: cloned,
		position,
		rotation,
		scale
	});
}
function HavenSky() {
	const hdr = useLoader(RGBELoader, HAVEN.hdr);
	const { scene } = useThree();
	(0, import_react.useLayoutEffect)(() => {
		hdr.mapping = 303;
		const prev = scene.environment;
		scene.environment = hdr;
		scene.environmentIntensity = .32;
		return () => {
			scene.environment = prev;
		};
	}, [hdr, scene]);
	return null;
}
function HavenTree({ position, scale = 1, seed = 1 }) {
	const bark = useHavenPbr("bark", [1, 2]);
	const leaf = useLoader(TextureLoader, "/polyhaven/tex/leaves/diff.png");
	(0, import_react.useLayoutEffect)(() => {
		leaf.colorSpace = SRGBColorSpace;
	}, [leaf]);
	const h = 5.6 + seed % 7 * .5;
	const lean = (seed % 5 - 2) * .028;
	const yaw = seed * .7;
	const canopy = h * .92;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position,
		scale,
		rotation: [
			0,
			yaw,
			lean
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					h * .36,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.11,
					.32,
					h * .72,
					10
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, {
					maps: bark,
					color: "#c8b39a"
				})]
			}),
			[
				[
					.18,
					h * .52,
					.12,
					.55,
					.7,
					.35,
					1.6
				],
				[
					-.16,
					h * .62,
					-.1,
					-.45,
					1.8,
					-.4,
					1.35
				],
				[
					.08,
					h * .7,
					-.18,
					.35,
					2.6,
					.55,
					1.2
				],
				[
					-.12,
					h * .48,
					.16,
					-.6,
					.4,
					.45,
					1.1
				]
			].map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					b[0],
					b[1],
					b[2]
				],
				rotation: [
					b[3],
					b[4],
					b[5]
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.035,
					.09,
					b[6],
					6
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PbrMat, {
					maps: bark,
					color: "#c8b39a"
				})]
			}, `br-${i}`)),
			[
				0,
				1,
				2,
				3,
				4
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					Math.sin(i * 1.256) * .22,
					h * (.68 + i % 3 * .07),
					Math.cos(i * 1.256) * .22
				],
				rotation: [
					.15 * (i % 2 - .5),
					i * Math.PI / 2.5,
					.12 * (i - 2)
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [canopy, canopy] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					map: leaf,
					alphaTest: .38,
					transparent: true,
					side: 2,
					roughness: .82,
					metalness: 0,
					envMapIntensity: .4
				})]
			}, `c-${i}`))
		]
	});
}
var MOD = 3;
var prepared = /* @__PURE__ */ new WeakSet();
function prepScene(root) {
	if (prepared.has(root)) return;
	root.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh) return;
		mesh.castShadow = true;
		mesh.receiveShadow = true;
		const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
		for (const mat of mats) {
			const std = mat;
			if (!std?.isMeshStandardMaterial) continue;
			std.envMapIntensity = .75;
			if ((std.name || "").toLowerCase().includes("glass")) {
				std.transparent = true;
				std.opacity = .4;
				std.roughness = .08;
				std.metalness = .18;
				std.envMapIntensity = 1.55;
				std.side = 2;
			}
		}
	});
	prepared.add(root);
}
function useHavenIndex(src) {
	const gltf = useLoader(GLTFLoader, src);
	return (0, import_react.useMemo)(() => {
		prepScene(gltf.scene);
		const map = /* @__PURE__ */ new Map();
		for (const child of gltf.scene.children) if (child.name) map.set(child.name, child);
		gltf.scene.traverse((obj) => {
			if (obj.name && !map.has(obj.name)) map.set(obj.name, obj);
		});
		return map;
	}, [gltf]);
}
function stamp(src, reset) {
	const obj = clone(src);
	if (reset) {
		obj.position.set(0, 0, 0);
		obj.rotation.set(0, 0, 0);
		obj.quaternion.identity();
		obj.scale.set(1, 1, 1);
	}
	obj.traverse((child) => {
		const mesh = child;
		if (mesh.isMesh) {
			mesh.castShadow = true;
			mesh.receiveShadow = true;
		}
	});
	return obj;
}
function modulePiece(templates, name) {
	const src = templates.get(name);
	if (!src) return null;
	const obj = stamp(src, true);
	obj.position.set(1.5, 0, 0);
	return obj;
}
function HavenPart({ src, name, position, rotation, scale = 1, centerModule = false }) {
	const index = useHavenIndex(src);
	const obj = (0, import_react.useMemo)(() => {
		const srcNode = index.get(name);
		if (!srcNode) return null;
		const g = new Group();
		const cloned = stamp(srcNode, true);
		if (centerModule) cloned.position.set(1.5, 0, 0);
		g.add(cloned);
		return g;
	}, [
		index,
		name,
		centerModule
	]);
	if (!obj) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", {
		object: obj,
		position,
		rotation,
		scale
	});
}
function HavenSubset({ src, names, position, rotation, scale = 1, ground = true }) {
	const gltf = useLoader(GLTFLoader, src);
	const cloned = (0, import_react.useMemo)(() => {
		prepScene(gltf.scene);
		const g = new Group();
		const allow = names ? new Set(names) : null;
		for (const child of gltf.scene.children) {
			if (allow && !allow.has(child.name)) continue;
			g.add(stamp(child, false));
		}
		if (ground && g.children.length) {
			const box = new Box3().setFromObject(g);
			if (Number.isFinite(box.min.y)) {
				const dx = (box.min.x + box.max.x) / 2;
				const dy = box.min.y;
				const dz = (box.min.z + box.max.z) / 2;
				for (const child of g.children) {
					child.position.x -= dx;
					child.position.y -= dy;
					child.position.z -= dz;
				}
			}
		}
		return g;
	}, [
		gltf,
		names,
		ground
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", {
		object: cloned,
		position,
		rotation,
		scale
	});
}
var HYDRANT_CLEAN = [
	"fire_hydrant",
	"fire_hydrant_cap_01",
	"fire_hydrant_cap_02",
	"fire_hydrant_cap_03",
	"fire_hydrant_chain"
];
var HYDRANT_AGED = [
	"fire_hydrant_aged",
	"fire_hydrant_cap_01_aged",
	"fire_hydrant_cap_02_aged",
	"fire_hydrant_cap_03_aged",
	"fire_hydrant_chain_aged"
];
var BENCH_PARTS = [
	"legs_double",
	"legs_single",
	"crossbar",
	"seat",
	"seat_back",
	"arm_rest_01",
	"arm_rest_02",
	"back_support_l",
	"back_support_r"
];
function HavenHydrant(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenSubset, {
		src: HAVEN.hydrant,
		names: props.aged ? HYDRANT_AGED : HYDRANT_CLEAN,
		position: props.position,
		rotation: props.rotation,
		scale: props.scale ?? 1
	});
}
function HavenBench(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenSubset, {
		src: HAVEN.bench,
		names: BENCH_PARTS,
		position: props.position,
		rotation: props.rotation,
		scale: props.scale ?? 1
	});
}
function HavenFireEscape(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenSubset, {
		src: HAVEN.escape,
		position: props.position,
		rotation: props.rotation,
		scale: props.scale ?? 1
	});
}
function facePose(face, col, along, cols, rows) {
	const halfW = cols * MOD / 2;
	const halfD = rows * MOD / 2;
	const t = (col + .5) * MOD - along * MOD / 2;
	switch (face) {
		case "n": return {
			x: t,
			z: halfD,
			yaw: 0
		};
		case "s": return {
			x: -t,
			z: -halfD,
			yaw: Math.PI
		};
		case "e": return {
			x: halfW,
			z: -t,
			yaw: Math.PI / 2
		};
		case "w": return {
			x: -halfW,
			z: t,
			yaw: -Math.PI / 2
		};
	}
}
function addModule(root, templates, names, x, y, z, yaw) {
	const cell = new Group();
	cell.position.set(x, y, z);
	cell.rotation.y = yaw;
	for (const name of names) {
		const piece = modulePiece(templates, name);
		if (piece) cell.add(piece);
	}
	if (cell.children.length) root.add(cell);
}
function assembleFacade(templates, cols, rows, stories, kind) {
	const root = new Group();
	const faces = [
		{
			face: "n",
			along: cols
		},
		{
			face: "s",
			along: cols
		},
		{
			face: "e",
			along: rows
		},
		{
			face: "w",
			along: rows
		}
	];
	const wallWin = kind === "factory" ? "wall_window_centered_large_01" : "wall_window_centered_small_01";
	const wallDoor = kind === "factory" ? "wall_window_centered_large_01" : "wall_door_centered_small_01";
	const windowName = kind === "factory" ? null : "window_centered_small_01";
	const doorName = kind === "factory" ? null : "door_centered_small_01";
	const crown = "crown_standard_standard_01";
	const base = kind === "factory" ? "base_standard_standard_01" : "base_standard_01";
	for (const { face, along } of faces) for (let col = 0; col < along; col++) {
		const pose = facePose(face, col, along, cols, rows);
		const doorHere = face === "n" && col === Math.floor((along - 1) / 2);
		addModule(root, templates, [base], pose.x, 0, pose.z, pose.yaw);
		for (let story = 0; story < stories; story++) {
			const y = story * MOD;
			if (story === 0 && doorHere && doorName) addModule(root, templates, [wallDoor, doorName], pose.x, y, pose.z, pose.yaw);
			else addModule(root, templates, windowName ? [wallWin, windowName] : [wallWin], pose.x, y, pose.z, pose.yaw);
		}
		addModule(root, templates, [crown], pose.x, stories * MOD, pose.z, pose.yaw);
	}
	return root;
}
function mergeGroup(root) {
	root.updateMatrixWorld(true);
	const byMat = /* @__PURE__ */ new Map();
	root.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh || !mesh.geometry) return;
		const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
		if (!mat) return;
		const geo = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
		geo.applyMatrix4(mesh.matrixWorld);
		const list = byMat.get(mat) ?? [];
		list.push(geo);
		byMat.set(mat, list);
	});
	const out = new Group();
	for (const [mat, geos] of byMat) {
		let merged = null;
		try {
			merged = mergeGeometries(geos, false);
		} catch {
			merged = null;
		}
		if (merged) {
			geos.forEach((g) => g.dispose());
			const mesh = new Mesh(merged, mat);
			mesh.castShadow = true;
			mesh.receiveShadow = true;
			out.add(mesh);
		} else for (const g of geos) {
			const mesh = new Mesh(g, mat);
			mesh.castShadow = true;
			mesh.receiveShadow = true;
			out.add(mesh);
		}
	}
	return out;
}
var protoCache = /* @__PURE__ */ new Map();
function facadeProto(templates, key, cols, rows, stories, kind) {
	const hit = protoCache.get(key);
	if (hit) return hit;
	const merged = mergeGroup(assembleFacade(templates, cols, rows, stories, kind));
	protoCache.set(key, merged);
	return merged;
}
function tintClone(src, emissive, intensity) {
	const cloned = src.clone(true);
	if (intensity <= 0) return cloned;
	cloned.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh) return;
		const mat = mesh.material;
		if (!mat?.isMeshStandardMaterial) return;
		if ((mat.name || "").toLowerCase().includes("glass")) return;
		const next = mat.clone();
		next.emissive = new Color(emissive);
		next.emissiveIntensity = intensity;
		mesh.material = next;
	});
	return cloned;
}
function FacadeBuilding({ cols, rows, stories, kind = "apt", position, rotation, selected = false, body, roof, color }) {
	const templates = useHavenIndex(kind === "factory" ? HAVEN.factory : HAVEN.apt);
	const key = `${kind}-${cols}x${rows}x${stories}`;
	const proto = (0, import_react.useMemo)(() => facadeProto(templates, key, cols, rows, stories, kind), [
		templates,
		key,
		cols,
		rows,
		stories,
		kind
	]);
	const shell = (0, import_react.useMemo)(() => tintClone(proto, selected ? "#12301c" : "#000000", selected ? .28 : 0), [proto, selected]);
	const w = cols * MOD;
	const d = rows * MOD;
	const h = stories * MOD;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position,
		rotation,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
				args: [
					w - .18,
					h,
					d - .18
				],
				maps: body,
				position: [
					0,
					h / 2,
					0
				],
				color,
				emissive: selected ? "#12301c" : "#152033",
				emissiveIntensity: selected ? .28 : .06,
				texel: 2.4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", { object: shell }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UvBox, {
				args: [
					w + .2,
					.22,
					d + .2
				],
				maps: roof,
				position: [
					0,
					h + .1,
					0
				],
				texel: 1.6,
				castShadow: false
			})
		]
	});
}
function HouseWindows() {
	const windows = [
		[
			-2.5,
			.45,
			3.52,
			0
		],
		[
			2.5,
			.45,
			3.52,
			0
		],
		[
			-2.5,
			3.55,
			3.52,
			0
		],
		[
			0,
			3.55,
			3.52,
			0
		],
		[
			2.5,
			3.55,
			3.52,
			0
		],
		[
			-2.5,
			.45,
			-3.52,
			Math.PI
		],
		[
			2.5,
			.45,
			-3.52,
			Math.PI
		],
		[
			-2.5,
			3.55,
			-3.52,
			Math.PI
		],
		[
			2.5,
			3.55,
			-3.52,
			Math.PI
		],
		[
			4.12,
			.45,
			0,
			Math.PI / 2
		],
		[
			4.12,
			3.55,
			-1.4,
			Math.PI / 2
		],
		[
			4.12,
			3.55,
			1.4,
			Math.PI / 2
		],
		[
			-4.12,
			.45,
			1.2,
			-Math.PI / 2
		],
		[
			-4.12,
			3.55,
			0,
			-Math.PI / 2
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenPart, {
			src: HAVEN.apt,
			name: "door_centered_small_01",
			centerModule: true,
			position: [
				0,
				.02,
				3.55
			]
		}),
		windows.map(([x, y, z, yaw], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenPart, {
			src: HAVEN.apt,
			name: "window_centered_small_01",
			centerModule: true,
			position: [
				x,
				y,
				z
			],
			rotation: [
				0,
				yaw,
				0
			]
		}, i)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenPart, {
			src: HAVEN.shutter,
			name: "rollershutter_door",
			position: [
				5.85,
				0,
				2.35
			],
			rotation: [
				0,
				Math.PI / 2,
				0
			],
			scale: 1.15
		})
	] });
}
function scatter(count, seed, span, avoidRoads = true) {
	const rand = mulberry32(seed);
	const out = [];
	const heroes = [
		[
			ASSETS.central.world[0],
			ASSETS.central.world[2],
			16
		],
		[
			ASSETS.elm.world[0],
			ASSETS.elm.world[2],
			14
		],
		[
			ASSETS.highland.world[0],
			ASSETS.highland.world[2],
			18
		]
	];
	let i = 0;
	while (out.length < count && i < 500) {
		i += 1;
		const x = (rand() - .5) * span;
		const z = (rand() - .5) * span;
		if (avoidRoads && (Math.abs(x) % 20 < 3.2 || Math.abs(z) % 20 < 3.2)) continue;
		if (heroes.some(([hx, hz, r]) => Math.hypot(x - hx, z - hz) < r)) continue;
		out.push([
			x,
			0,
			z,
			rand()
		]);
	}
	return out;
}
function WorldDressing() {
	const trees = (0, import_react.useMemo)(() => scatter(12, 91, 96), []);
	const grass = (0, import_react.useMemo)(() => scatter(12, 44, 90), []);
	const ferns = (0, import_react.useMemo)(() => scatter(6, 18, 80), []);
	const lamps = [];
	const hydrants = [];
	for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
		if ((i + j) % 2 !== 0) continue;
		lamps.push([
			i * 20 + 1.4,
			0,
			j * 20 + 1.4
		]);
		if (i === 0 || j === 0) hydrants.push([
			i * 20 - 1.3,
			0,
			j * 20 + 1.5
		]);
	}
	const cars = [
		[
			8,
			0,
			20.9,
			0
		],
		[
			-12,
			0,
			-19.1,
			Math.PI
		],
		[
			28,
			0,
			1.15,
			Math.PI / 2
		],
		[
			-21,
			0,
			-8,
			-Math.PI / 2
		],
		[
			40.4,
			0,
			-8,
			Math.PI / 2
		],
		[
			-40,
			0,
			21.1,
			0
		],
		[
			16,
			0,
			40.9,
			0
		],
		[
			-28,
			0,
			-39.1,
			Math.PI
		]
	];
	const benches = [
		[
			10,
			0,
			22.4,
			0
		],
		[
			-14,
			0,
			22.4,
			0
		],
		[
			22.4,
			0,
			-10,
			Math.PI / 2
		],
		[
			-18.6,
			0,
			8,
			-Math.PI / 2
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		trees.map(([x, y, z, r], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
			position: [
				x,
				y,
				z
			],
			scale: .85 + r * .55,
			seed: i + 3
		}, `t-${i}`)),
		grass.map(([x, , z, r], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.grass,
			position: [
				x,
				0,
				z
			],
			rotation: [
				0,
				r * 6,
				0
			],
			scale: 1.2 + r
		}, `g-${i}`)),
		ferns.map(([x, , z, r], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.fern,
			position: [
				x,
				0,
				z
			],
			rotation: [
				0,
				r * 8,
				0
			],
			scale: 1.4 + r
		}, `f-${i}`)),
		lamps.map(([x, , z], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.lamp,
			position: [
				x,
				0,
				z
			],
			scale: 1
		}, `l-${i}`)),
		hydrants.map(([x, , z], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenHydrant, {
			position: [
				x,
				0,
				z
			],
			aged: i % 3 === 0
		}, `h-${i}`)),
		benches.map(([x, , z, rot], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenBench, {
			position: [
				x,
				0,
				z
			],
			rotation: [
				0,
				rot,
				0
			]
		}, `b-${i}`)),
		cars.map(([x, , z, rot], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.car,
			position: [
				x,
				0,
				z
			],
			rotation: [
				0,
				rot,
				0
			],
			scale: 1
		}, `c-${i}`))
	] });
}
function LotDressing() {
	const [x, , z] = ASSETS.central.world;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			0,
			z
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.fence,
				position: [
					0,
					0,
					8.4
				],
				scale: 1.15
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.barrel,
				position: [
					-4.2,
					0,
					-6.4
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.barrel,
				position: [
					-3.4,
					0,
					-6.1
				],
				rotation: [
					0,
					.6,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.crate,
				position: [
					4.6,
					0,
					-6.8
				],
				scale: 1.1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.crate2,
				position: [
					5.4,
					0,
					-5.6
				],
				rotation: [
					0,
					.5,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.box,
				position: [
					3.7,
					0,
					-6.2
				],
				rotation: [
					0,
					.4,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.box,
				position: [
					3.9,
					.42,
					-6.15
				],
				rotation: [
					0,
					-.3,
					0
				],
				scale: .85
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.tyre,
				position: [
					4.8,
					0,
					5.6
				],
				rotation: [
					0,
					.8,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.power,
				position: [
					-5.6,
					0,
					6.2
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.utility,
				position: [
					5.8,
					0,
					6.4
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.stump,
				position: [
					2.4,
					0,
					5.8
				],
				scale: .9
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.grass,
				position: [
					-2.2,
					0,
					4.4
				],
				scale: 1.6
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.ladder,
				position: [
					-3.6,
					0,
					5.2
				],
				rotation: [
					0,
					.8,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.cement,
				position: [
					-2.4,
					0,
					-6.8
				],
				rotation: [
					0,
					.3,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.cement,
				position: [
					-1.9,
					.18,
					-6.55
				],
				rotation: [
					0,
					-.4,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.cement,
				position: [
					-2.15,
					0,
					-6.15
				],
				rotation: [
					0,
					1.1,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.barrier,
				position: [
					-5.2,
					0,
					.4
				],
				rotation: [
					0,
					Math.PI / 2,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.barrier,
				position: [
					-5.2,
					0,
					2.1
				],
				rotation: [
					0,
					Math.PI / 2,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.stone,
				position: [
					5.6,
					.4,
					2.2
				],
				scale: [
					.85,
					.42,
					.7
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.stone,
				position: [
					-5.4,
					.35,
					-4.8
				],
				rotation: [
					0,
					.4,
					0
				],
				scale: [
					.7,
					.38,
					.85
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenHydrant, {
				position: [
					5.2,
					0,
					8.8
				],
				aged: true
			})
		]
	});
}
function HouseDressing() {
	const [x, , z] = ASSETS.elm.world;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			0,
			z
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.picnic,
				position: [
					6.6,
					0,
					-1.4
				],
				rotation: [
					0,
					.4,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.plant,
				position: [
					4.6,
					0,
					3.8
				],
				scale: 1.15
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.plant,
				position: [
					-3.8,
					0,
					3.6
				],
				scale: .9
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.fern,
				position: [
					-5.2,
					0,
					-3.4
				],
				scale: 1.6
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.stump,
				position: [
					7.4,
					0,
					3.2
				],
				scale: .7
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
				position: [
					-7.2,
					0,
					-3.8
				],
				scale: 1.05,
				seed: 11
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
				position: [
					8.6,
					0,
					-5.2
				],
				scale: .92,
				seed: 6
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.grass,
				position: [
					-5.6,
					0,
					1.2
				],
				scale: 1.5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.grass,
				position: [
					7.8,
					0,
					2.4
				],
				scale: 1.3
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenBench, {
				position: [
					7.2,
					0,
					.8
				],
				rotation: [
					0,
					-.4,
					0
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenHydrant, { position: [
				8.8,
				0,
				3.6
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.utility,
				position: [
					-4.8,
					0,
					4.2
				],
				scale: .85
			})
		]
	});
}
function FourplexDressing() {
	const [x, , z] = ASSETS.highland.world;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			0,
			z
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.car,
				position: [
					-8.4,
					0,
					12.4
				],
				rotation: [
					0,
					Math.PI / 2,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.car,
				position: [
					-3.2,
					0,
					12.4
				],
				rotation: [
					0,
					Math.PI / 2,
					0
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.trash,
				position: [
					10.4,
					0,
					-9.6
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.trash,
				position: [
					11.2,
					0,
					-9.6
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.lamp,
				position: [
					11.6,
					0,
					11.6
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.lamp,
				position: [
					-11.6,
					0,
					-11.6
				],
				scale: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.plant,
				position: [
					8.4,
					0,
					8.6
				],
				scale: 1.1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.plant,
				position: [
					-8.4,
					0,
					8.6
				],
				scale: 1.1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
				position: [
					14.2,
					0,
					4
				],
				scale: 1.1,
				seed: 4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
				position: [
					-14.6,
					0,
					-3.2
				],
				scale: 1.2,
				seed: 9
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenBench, {
				position: [
					6.2,
					0,
					12.2
				],
				rotation: [
					0,
					Math.PI,
					0
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenBench, {
				position: [
					-6.2,
					0,
					12.2
				],
				rotation: [
					0,
					Math.PI,
					0
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenHydrant, { position: [
				12.4,
				0,
				10.2
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenFireEscape, {
				position: [
					11.4,
					0,
					4.2
				],
				rotation: [
					0,
					Math.PI / 2,
					0
				],
				scale: .72
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.utility,
				position: [
					-12.2,
					0,
					8.4
				]
			})
		]
	});
}
function MassingDressing({ product }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
			position: [
				-7.4,
				0,
				-6.2
			],
			scale: .7,
			seed: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
			position: [
				8.2,
				0,
				-5.4
			],
			scale: .62,
			seed: 8
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenTree, {
			position: [
				-6.8,
				0,
				7.1
			],
			scale: .55,
			seed: 5
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.grass,
			position: [
				-4.2,
				0,
				5.4
			],
			scale: 1.4
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.grass,
			position: [
				5.1,
				0,
				-4.8
			],
			scale: 1.2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.grass,
			position: [
				3.4,
				0,
				6.2
			],
			scale: 1.1
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.fern,
			position: [
				-5.6,
				0,
				-3.2
			],
			scale: 1.3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
			src: HAVEN.stump,
			position: [
				6.4,
				0,
				4.8
			],
			scale: .55
		}),
		product === "MF" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.car,
				position: [
					9.4,
					0,
					1.2
				],
				rotation: [
					0,
					-Math.PI / 2,
					0
				],
				scale: .55
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.trash,
				position: [
					-8.2,
					0,
					2.4
				],
				scale: .7
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenHydrant, {
				position: [
					8.6,
					0,
					-2.4
				],
				scale: .7
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.picnic,
				position: [
					7.2,
					0,
					2.6
				],
				scale: .55
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenGltf, {
				src: HAVEN.plant,
				position: [
					-3.4,
					0,
					6.4
				],
				scale: .7
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HavenBench, {
				position: [
					6.2,
					0,
					-2.8
				],
				scale: .7
			})
		] })
	] });
}
//#endregion
export { HouseWindows as a, PbrMat as c, useHavenPbr as d, HouseDressing as i, UvBox as l, FourplexDressing as n, LotDressing as o, HavenSky as r, MassingDressing as s, FacadeBuilding as t, WorldDressing as u };
