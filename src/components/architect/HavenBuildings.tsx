import { useLoader } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import { ASSETS } from "@/app/data";
import { mulberry32 } from "@/app/lib";
import { HAVEN, HavenGltf, HavenTree, UvBox, type HavenMaps } from "./HavenKit";

const MOD = 3;
const prepared = new WeakSet<THREE.Object3D>();

function prepScene(root: THREE.Object3D) {
  if (prepared.has(root)) return;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      const std = mat as THREE.MeshStandardMaterial;
      if (!std?.isMeshStandardMaterial) continue;
      std.envMapIntensity = 0.75;
      if ((std.name || "").toLowerCase().includes("glass")) {
        std.transparent = true;
        std.opacity = 0.4;
        std.roughness = 0.08;
        std.metalness = 0.18;
        std.envMapIntensity = 1.55;
        std.side = THREE.DoubleSide;
      }
    }
  });
  prepared.add(root);
}

export function useHavenIndex(src: string) {
  const gltf = useLoader(GLTFLoader, src);
  return useMemo(() => {
    prepScene(gltf.scene);
    const map = new Map<string, THREE.Object3D>();
    for (const child of gltf.scene.children) {
      if (child.name) map.set(child.name, child);
    }
    gltf.scene.traverse((obj) => {
      if (obj.name && !map.has(obj.name)) map.set(obj.name, obj);
    });
    return map;
  }, [gltf]);
}

function stamp(src: THREE.Object3D, reset: boolean) {
  const obj = cloneSkinned(src);
  if (reset) {
    obj.position.set(0, 0, 0);
    obj.rotation.set(0, 0, 0);
    obj.quaternion.identity();
    obj.scale.set(1, 1, 1);
  }
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });
  return obj;
}

function modulePiece(templates: Map<string, THREE.Object3D>, name: string) {
  const src = templates.get(name);
  if (!src) return null;
  const obj = stamp(src, true);
  obj.position.set(1.5, 0, 0);
  return obj;
}

export function HavenPart({
  src,
  name,
  position,
  rotation,
  scale = 1,
  centerModule = false,
}: {
  src: string;
  name: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  centerModule?: boolean;
}) {
  const index = useHavenIndex(src);
  const obj = useMemo(() => {
    const srcNode = index.get(name);
    if (!srcNode) return null;
    const g = new THREE.Group();
    const cloned = stamp(srcNode, true);
    if (centerModule) cloned.position.set(1.5, 0, 0);
    g.add(cloned);
    return g;
  }, [index, name, centerModule]);
  if (!obj) return null;
  return <primitive object={obj} position={position} rotation={rotation} scale={scale} />;
}

export function HavenSubset({
  src,
  names,
  position,
  rotation,
  scale = 1,
  ground = true,
}: {
  src: string;
  names?: string[];
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  ground?: boolean;
}) {
  const gltf = useLoader(GLTFLoader, src);
  const cloned = useMemo(() => {
    prepScene(gltf.scene);
    const g = new THREE.Group();
    const allow = names ? new Set(names) : null;
    for (const child of gltf.scene.children) {
      if (allow && !allow.has(child.name)) continue;
      g.add(stamp(child, false));
    }
    if (ground && g.children.length) {
      const box = new THREE.Box3().setFromObject(g);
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
  }, [gltf, names, ground]);
  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
}

const HYDRANT_CLEAN = [
  "fire_hydrant",
  "fire_hydrant_cap_01",
  "fire_hydrant_cap_02",
  "fire_hydrant_cap_03",
  "fire_hydrant_chain",
];
const HYDRANT_AGED = [
  "fire_hydrant_aged",
  "fire_hydrant_cap_01_aged",
  "fire_hydrant_cap_02_aged",
  "fire_hydrant_cap_03_aged",
  "fire_hydrant_chain_aged",
];
const BENCH_PARTS = [
  "legs_double",
  "legs_single",
  "crossbar",
  "seat",
  "seat_back",
  "arm_rest_01",
  "arm_rest_02",
  "back_support_l",
  "back_support_r",
];

export function HavenHydrant(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  aged?: boolean;
}) {
  return (
    <HavenSubset
      src={HAVEN.hydrant}
      names={props.aged ? HYDRANT_AGED : HYDRANT_CLEAN}
      position={props.position}
      rotation={props.rotation}
      scale={props.scale ?? 1}
    />
  );
}

export function HavenBench(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  return (
    <HavenSubset
      src={HAVEN.bench}
      names={BENCH_PARTS}
      position={props.position}
      rotation={props.rotation}
      scale={props.scale ?? 1}
    />
  );
}

export function HavenFireEscape(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  return (
    <HavenSubset
      src={HAVEN.escape}
      position={props.position}
      rotation={props.rotation}
      scale={props.scale ?? 1}
    />
  );
}

type Face = "n" | "s" | "e" | "w";
export type FacadeKind = "apt" | "factory";

function facePose(face: Face, col: number, along: number, cols: number, rows: number) {
  const halfW = (cols * MOD) / 2;
  const halfD = (rows * MOD) / 2;
  const t = (col + 0.5) * MOD - (along * MOD) / 2;
  switch (face) {
    case "n":
      return { x: t, z: halfD, yaw: 0 };
    case "s":
      return { x: -t, z: -halfD, yaw: Math.PI };
    case "e":
      return { x: halfW, z: -t, yaw: Math.PI / 2 };
    case "w":
      return { x: -halfW, z: t, yaw: -Math.PI / 2 };
  }
}

function addModule(
  root: THREE.Group,
  templates: Map<string, THREE.Object3D>,
  names: string[],
  x: number,
  y: number,
  z: number,
  yaw: number,
) {
  const cell = new THREE.Group();
  cell.position.set(x, y, z);
  cell.rotation.y = yaw;
  for (const name of names) {
    const piece = modulePiece(templates, name);
    if (piece) cell.add(piece);
  }
  if (cell.children.length) root.add(cell);
}

function assembleFacade(
  templates: Map<string, THREE.Object3D>,
  cols: number,
  rows: number,
  stories: number,
  kind: FacadeKind,
) {
  const root = new THREE.Group();
  const faces: Array<{ face: Face; along: number }> = [
    { face: "n", along: cols },
    { face: "s", along: cols },
    { face: "e", along: rows },
    { face: "w", along: rows },
  ];
  const wallWin = kind === "factory" ? "wall_window_centered_large_01" : "wall_window_centered_small_01";
  const wallDoor = kind === "factory" ? "wall_window_centered_large_01" : "wall_door_centered_small_01";
  const windowName = kind === "factory" ? null : "window_centered_small_01";
  const doorName = kind === "factory" ? null : "door_centered_small_01";
  const crown = "crown_standard_standard_01";
  const base = kind === "factory" ? "base_standard_standard_01" : "base_standard_01";

  for (const { face, along } of faces) {
    for (let col = 0; col < along; col++) {
      const pose = facePose(face, col, along, cols, rows);
      const doorHere = face === "n" && col === Math.floor((along - 1) / 2);
      addModule(root, templates, [base], pose.x, 0, pose.z, pose.yaw);
      for (let story = 0; story < stories; story++) {
        const y = story * MOD;
        if (story === 0 && doorHere && doorName) {
          addModule(root, templates, [wallDoor, doorName], pose.x, y, pose.z, pose.yaw);
        } else {
          const names = windowName ? [wallWin, windowName] : [wallWin];
          addModule(root, templates, names, pose.x, y, pose.z, pose.yaw);
        }
      }
      addModule(root, templates, [crown], pose.x, stories * MOD, pose.z, pose.yaw);
    }
  }
  return root;
}

function mergeGroup(root: THREE.Group) {
  root.updateMatrixWorld(true);
  const byMat = new Map<THREE.Material, THREE.BufferGeometry[]>();
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    if (!mat) return;
    const geo = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    geo.applyMatrix4(mesh.matrixWorld);
    const list = byMat.get(mat) ?? [];
    list.push(geo);
    byMat.set(mat, list);
  });
  const out = new THREE.Group();
  for (const [mat, geos] of byMat) {
    let merged: THREE.BufferGeometry | null = null;
    try {
      merged = mergeGeometries(geos, false);
    } catch {
      merged = null;
    }
    if (merged) {
      geos.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      out.add(mesh);
    } else {
      for (const g of geos) {
        const mesh = new THREE.Mesh(g, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        out.add(mesh);
      }
    }
  }
  return out;
}

const protoCache = new Map<string, THREE.Group>();

function facadeProto(templates: Map<string, THREE.Object3D>, key: string, cols: number, rows: number, stories: number, kind: FacadeKind) {
  const hit = protoCache.get(key);
  if (hit) return hit;
  const assembled = assembleFacade(templates, cols, rows, stories, kind);
  const merged = mergeGroup(assembled);
  protoCache.set(key, merged);
  return merged;
}

function tintClone(src: THREE.Group, emissive: string, intensity: number) {
  const cloned = src.clone(true);
  if (intensity <= 0) return cloned;
  cloned.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = mesh.material as THREE.MeshStandardMaterial;
    if (!mat?.isMeshStandardMaterial) return;
    if ((mat.name || "").toLowerCase().includes("glass")) return;
    const next = mat.clone();
    next.emissive = new THREE.Color(emissive);
    next.emissiveIntensity = intensity;
    mesh.material = next;
  });
  return cloned;
}

export function FacadeBuilding({
  cols,
  rows,
  stories,
  kind = "apt",
  position,
  rotation,
  selected = false,
  body,
  roof,
  color,
}: {
  cols: number;
  rows: number;
  stories: number;
  kind?: FacadeKind;
  position?: [number, number, number];
  rotation?: [number, number, number];
  selected?: boolean;
  body: HavenMaps;
  roof: HavenMaps;
  color?: string;
}) {
  const src = kind === "factory" ? HAVEN.factory : HAVEN.apt;
  const templates = useHavenIndex(src);
  const key = `${kind}-${cols}x${rows}x${stories}`;
  const proto = useMemo(
    () => facadeProto(templates, key, cols, rows, stories, kind),
    [templates, key, cols, rows, stories, kind],
  );
  const shell = useMemo(
    () => tintClone(proto, selected ? "#12301c" : "#000000", selected ? 0.28 : 0),
    [proto, selected],
  );
  const w = cols * MOD;
  const d = rows * MOD;
  const h = stories * MOD;
  return (
    <group position={position} rotation={rotation}>
      <UvBox
        args={[w - 0.18, h, d - 0.18]}
        maps={body}
        position={[0, h / 2, 0]}
        color={color}
        emissive={selected ? "#12301c" : "#152033"}
        emissiveIntensity={selected ? 0.28 : 0.06}
        texel={2.4}
      />
      <primitive object={shell} />
      <UvBox
        args={[w + 0.2, 0.22, d + 0.2]}
        maps={roof}
        position={[0, h + 0.1, 0]}
        texel={1.6}
        castShadow={false}
      />
    </group>
  );
}

export function HouseWindows() {
  const windows: Array<[number, number, number, number]> = [
    [-2.5, 0.45, 3.52, 0],
    [2.5, 0.45, 3.52, 0],
    [-2.5, 3.55, 3.52, 0],
    [0, 3.55, 3.52, 0],
    [2.5, 3.55, 3.52, 0],
    [-2.5, 0.45, -3.52, Math.PI],
    [2.5, 0.45, -3.52, Math.PI],
    [-2.5, 3.55, -3.52, Math.PI],
    [2.5, 3.55, -3.52, Math.PI],
    [4.12, 0.45, 0, Math.PI / 2],
    [4.12, 3.55, -1.4, Math.PI / 2],
    [4.12, 3.55, 1.4, Math.PI / 2],
    [-4.12, 0.45, 1.2, -Math.PI / 2],
    [-4.12, 3.55, 0, -Math.PI / 2],
  ];
  return (
    <group>
      <HavenPart
        src={HAVEN.apt}
        name="door_centered_small_01"
        centerModule
        position={[0, 0.02, 3.55]}
      />
      {windows.map(([x, y, z, yaw], i) => (
        <HavenPart
          key={i}
          src={HAVEN.apt}
          name="window_centered_small_01"
          centerModule
          position={[x, y, z]}
          rotation={[0, yaw, 0]}
        />
      ))}
      <HavenPart
        src={HAVEN.shutter}
        name="rollershutter_door"
        position={[5.85, 0, 2.35]}
        rotation={[0, Math.PI / 2, 0]}
        scale={1.15}
      />
    </group>
  );
}

function scatter(
  count: number,
  seed: number,
  span: number,
  avoidRoads = true,
): Array<[number, number, number, number]> {
  const rand = mulberry32(seed);
  const out: Array<[number, number, number, number]> = [];
  const heroes: Array<[number, number, number]> = [
    [ASSETS.central.world[0], ASSETS.central.world[2], 16],
    [ASSETS.elm.world[0], ASSETS.elm.world[2], 14],
    [ASSETS.highland.world[0], ASSETS.highland.world[2], 18],
  ];
  let i = 0;
  while (out.length < count && i < 500) {
    i += 1;
    const x = (rand() - 0.5) * span;
    const z = (rand() - 0.5) * span;
    if (avoidRoads && (Math.abs(x) % 20 < 3.2 || Math.abs(z) % 20 < 3.2)) continue;
    if (heroes.some(([hx, hz, r]) => Math.hypot(x - hx, z - hz) < r)) continue;
    out.push([x, 0, z, rand()]);
  }
  return out;
}

export function WorldDressing() {
  const trees = useMemo(() => scatter(12, 91, 96), []);
  const grass = useMemo(() => scatter(12, 44, 90), []);
  const ferns = useMemo(() => scatter(6, 18, 80), []);
  const lamps: Array<[number, number, number]> = [];
  const hydrants: Array<[number, number, number]> = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      if ((i + j) % 2 !== 0) continue;
      lamps.push([i * 20 + 1.4, 0, j * 20 + 1.4]);
      if (i === 0 || j === 0) hydrants.push([i * 20 - 1.3, 0, j * 20 + 1.5]);
    }
  }
  const cars: Array<[number, number, number, number]> = [
    [8, 0, 20.9, 0],
    [-12, 0, -19.1, Math.PI],
    [28, 0, 1.15, Math.PI / 2],
    [-21, 0, -8, -Math.PI / 2],
    [40.4, 0, -8, Math.PI / 2],
    [-40, 0, 21.1, 0],
    [16, 0, 40.9, 0],
    [-28, 0, -39.1, Math.PI],
  ];
  const benches: Array<[number, number, number, number]> = [
    [10, 0, 22.4, 0],
    [-14, 0, 22.4, 0],
    [22.4, 0, -10, Math.PI / 2],
    [-18.6, 0, 8, -Math.PI / 2],
  ];
  return (
    <group>
      {trees.map(([x, y, z, r], i) => (
        <HavenTree key={`t-${i}`} position={[x, y, z]} scale={0.85 + r * 0.55} seed={i + 3} />
      ))}
      {grass.map(([x, , z, r], i) => (
        <HavenGltf key={`g-${i}`} src={HAVEN.grass} position={[x, 0, z]} rotation={[0, r * 6, 0]} scale={1.2 + r} />
      ))}
      {ferns.map(([x, , z, r], i) => (
        <HavenGltf key={`f-${i}`} src={HAVEN.fern} position={[x, 0, z]} rotation={[0, r * 8, 0]} scale={1.4 + r} />
      ))}
      {lamps.map(([x, , z], i) => (
        <HavenGltf key={`l-${i}`} src={HAVEN.lamp} position={[x, 0, z]} scale={1} />
      ))}
      {hydrants.map(([x, , z], i) => (
        <HavenHydrant key={`h-${i}`} position={[x, 0, z]} aged={i % 3 === 0} />
      ))}
      {benches.map(([x, , z, rot], i) => (
        <HavenBench key={`b-${i}`} position={[x, 0, z]} rotation={[0, rot, 0]} />
      ))}
      {cars.map(([x, , z, rot], i) => (
        <HavenGltf key={`c-${i}`} src={HAVEN.car} position={[x, 0, z]} rotation={[0, rot, 0]} scale={1} />
      ))}
    </group>
  );
}

export function LotDressing() {
  const [x, , z] = ASSETS.central.world;
  return (
    <group position={[x, 0, z]}>
      <HavenGltf src={HAVEN.fence} position={[0, 0, 8.4]} scale={1.15} />
      <HavenGltf src={HAVEN.barrel} position={[-4.2, 0, -6.4]} scale={1} />
      <HavenGltf src={HAVEN.barrel} position={[-3.4, 0, -6.1]} rotation={[0, 0.6, 0]} scale={1} />
      <HavenGltf src={HAVEN.crate} position={[4.6, 0, -6.8]} scale={1.1} />
      <HavenGltf src={HAVEN.crate2} position={[5.4, 0, -5.6]} rotation={[0, 0.5, 0]} scale={1} />
      <HavenGltf src={HAVEN.box} position={[3.7, 0, -6.2]} rotation={[0, 0.4, 0]} scale={1} />
      <HavenGltf src={HAVEN.box} position={[3.9, 0.42, -6.15]} rotation={[0, -0.3, 0]} scale={0.85} />
      <HavenGltf src={HAVEN.tyre} position={[4.8, 0, 5.6]} rotation={[0, 0.8, 0]} scale={1} />
      <HavenGltf src={HAVEN.power} position={[-5.6, 0, 6.2]} scale={1} />
      <HavenGltf src={HAVEN.utility} position={[5.8, 0, 6.4]} scale={1} />
      <HavenGltf src={HAVEN.stump} position={[2.4, 0, 5.8]} scale={0.9} />
      <HavenGltf src={HAVEN.grass} position={[-2.2, 0, 4.4]} scale={1.6} />
      <HavenGltf src={HAVEN.ladder} position={[-3.6, 0, 5.2]} rotation={[0, 0.8, 0]} scale={1} />
      <HavenGltf src={HAVEN.cement} position={[-2.4, 0, -6.8]} rotation={[0, 0.3, 0]} scale={1} />
      <HavenGltf src={HAVEN.cement} position={[-1.9, 0.18, -6.55]} rotation={[0, -0.4, 0]} scale={1} />
      <HavenGltf src={HAVEN.cement} position={[-2.15, 0, -6.15]} rotation={[0, 1.1, 0]} scale={1} />
      <HavenGltf src={HAVEN.barrier} position={[-5.2, 0, 0.4]} rotation={[0, Math.PI / 2, 0]} scale={1} />
      <HavenGltf src={HAVEN.barrier} position={[-5.2, 0, 2.1]} rotation={[0, Math.PI / 2, 0]} scale={1} />
      <HavenGltf src={HAVEN.stone} position={[5.6, 0.4, 2.2]} scale={[0.85, 0.42, 0.7]} />
      <HavenGltf src={HAVEN.stone} position={[-5.4, 0.35, -4.8]} rotation={[0, 0.4, 0]} scale={[0.7, 0.38, 0.85]} />
      <HavenHydrant position={[5.2, 0, 8.8]} aged />
    </group>
  );
}

export function HouseDressing() {
  const [x, , z] = ASSETS.elm.world;
  return (
    <group position={[x, 0, z]}>
      <HavenGltf src={HAVEN.picnic} position={[6.6, 0, -1.4]} rotation={[0, 0.4, 0]} scale={1} />
      <HavenGltf src={HAVEN.plant} position={[4.6, 0, 3.8]} scale={1.15} />
      <HavenGltf src={HAVEN.plant} position={[-3.8, 0, 3.6]} scale={0.9} />
      <HavenGltf src={HAVEN.fern} position={[-5.2, 0, -3.4]} scale={1.6} />
      <HavenGltf src={HAVEN.stump} position={[7.4, 0, 3.2]} scale={0.7} />
      <HavenTree position={[-7.2, 0, -3.8]} scale={1.05} seed={11} />
      <HavenTree position={[8.6, 0, -5.2]} scale={0.92} seed={6} />
      <HavenGltf src={HAVEN.grass} position={[-5.6, 0, 1.2]} scale={1.5} />
      <HavenGltf src={HAVEN.grass} position={[7.8, 0, 2.4]} scale={1.3} />
      <HavenBench position={[7.2, 0, 0.8]} rotation={[0, -0.4, 0]} />
      <HavenHydrant position={[8.8, 0, 3.6]} />
      <HavenGltf src={HAVEN.utility} position={[-4.8, 0, 4.2]} scale={0.85} />
    </group>
  );
}

export function FourplexDressing() {
  const [x, , z] = ASSETS.highland.world;
  return (
    <group position={[x, 0, z]}>
      <HavenGltf src={HAVEN.car} position={[-8.4, 0, 12.4]} rotation={[0, Math.PI / 2, 0]} scale={1} />
      <HavenGltf src={HAVEN.car} position={[-3.2, 0, 12.4]} rotation={[0, Math.PI / 2, 0]} scale={1} />
      <HavenGltf src={HAVEN.trash} position={[10.4, 0, -9.6]} scale={1} />
      <HavenGltf src={HAVEN.trash} position={[11.2, 0, -9.6]} scale={1} />
      <HavenGltf src={HAVEN.lamp} position={[11.6, 0, 11.6]} scale={1} />
      <HavenGltf src={HAVEN.lamp} position={[-11.6, 0, -11.6]} scale={1} />
      <HavenGltf src={HAVEN.plant} position={[8.4, 0, 8.6]} scale={1.1} />
      <HavenGltf src={HAVEN.plant} position={[-8.4, 0, 8.6]} scale={1.1} />
      <HavenTree position={[14.2, 0, 4]} scale={1.1} seed={4} />
      <HavenTree position={[-14.6, 0, -3.2]} scale={1.2} seed={9} />
      <HavenBench position={[6.2, 0, 12.2]} rotation={[0, Math.PI, 0]} />
      <HavenBench position={[-6.2, 0, 12.2]} rotation={[0, Math.PI, 0]} />
      <HavenHydrant position={[12.4, 0, 10.2]} />
      <HavenFireEscape position={[11.4, 0, 4.2]} rotation={[0, Math.PI / 2, 0]} scale={0.72} />
      <HavenGltf src={HAVEN.utility} position={[-12.2, 0, 8.4]} />
    </group>
  );
}

export function MassingDressing({ product }: { product: string }) {
  return (
    <group>
      <HavenTree position={[-7.4, 0, -6.2]} scale={0.7} seed={2} />
      <HavenTree position={[8.2, 0, -5.4]} scale={0.62} seed={8} />
      <HavenTree position={[-6.8, 0, 7.1]} scale={0.55} seed={5} />
      <HavenGltf src={HAVEN.grass} position={[-4.2, 0, 5.4]} scale={1.4} />
      <HavenGltf src={HAVEN.grass} position={[5.1, 0, -4.8]} scale={1.2} />
      <HavenGltf src={HAVEN.grass} position={[3.4, 0, 6.2]} scale={1.1} />
      <HavenGltf src={HAVEN.fern} position={[-5.6, 0, -3.2]} scale={1.3} />
      <HavenGltf src={HAVEN.stump} position={[6.4, 0, 4.8]} scale={0.55} />
      {product === "MF" ? (
        <>
          <HavenGltf src={HAVEN.car} position={[9.4, 0, 1.2]} rotation={[0, -Math.PI / 2, 0]} scale={0.55} />
          <HavenGltf src={HAVEN.trash} position={[-8.2, 0, 2.4]} scale={0.7} />
          <HavenHydrant position={[8.6, 0, -2.4]} scale={0.7} />
        </>
      ) : (
        <>
          <HavenGltf src={HAVEN.picnic} position={[7.2, 0, 2.6]} scale={0.55} />
          <HavenGltf src={HAVEN.plant} position={[-3.4, 0, 6.4]} scale={0.7} />
          <HavenBench position={[6.2, 0, -2.8]} scale={0.7} />
        </>
      )}
    </group>
  );
}
