import { useLoader, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useEffect } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";

export const HAVEN = {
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
  shutter: "/polyhaven/models/rollershutter_door/rollershutter_door_1k.gltf",
} as const;

const TEX = {
  grass: "/polyhaven/tex/aerial_grass_rock",
  asphalt: "/polyhaven/tex/asphalt_02",
  brick: "/polyhaven/tex/red_brick_03",
  concrete: "/polyhaven/tex/concrete_layers_02",
  roof: "/polyhaven/tex/roof_09",
  mud: "/polyhaven/tex/brown_mud_dry",
  bark: "/polyhaven/tex/bark_brown_02",
} as const;

export type HavenTexId = keyof typeof TEX;

export type HavenMaps = {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
  metalnessMap: THREE.Texture;
};

export function useHavenPbr(id: HavenTexId, repeat: [number, number] = [1, 1]): HavenMaps {
  const base = TEX[id];
  const [mapSrc, norSrc, armSrc] = useLoader(THREE.TextureLoader, [
    `${base}/diff.jpg`,
    `${base}/nor.jpg`,
    `${base}/arm.jpg`,
  ]);
  const ru = repeat[0];
  const rv = repeat[1];
  const maps = useMemo(() => {
    const map = mapSrc.clone();
    const normalMap = norSrc.clone();
    const roughnessMap = armSrc.clone();
    return { map, normalMap, roughnessMap, metalnessMap: roughnessMap };
  }, [mapSrc, norSrc, armSrc]);
  useLayoutEffect(() => {
    maps.map.colorSpace = THREE.SRGBColorSpace;
    for (const t of [maps.map, maps.normalMap, maps.roughnessMap]) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 8;
      t.repeat.set(ru, rv);
      t.needsUpdate = true;
    }
  }, [maps, ru, rv]);
  return maps;
}

export function PbrMat({
  maps,
  color = "#ffffff",
  emissive = "#000000",
  emissiveIntensity = 0,
}: {
  maps: HavenMaps;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <meshStandardMaterial
      map={maps.map}
      normalMap={maps.normalMap}
      roughnessMap={maps.roughnessMap}
      metalnessMap={maps.metalnessMap}
      color={color}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
      roughness={1}
      metalness={1}
      envMapIntensity={0.55}
    />
  );
}

function scaleBoxUVs(geo: THREE.BoxGeometry, w: number, h: number, d: number, texel: number) {
  const uv = geo.getAttribute("uv");
  const faces: Array<[number, number]> = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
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

export function UvBox({
  args,
  maps,
  color,
  emissive,
  emissiveIntensity,
  texel = 2.4,
  position,
  rotation,
  receiveShadow,
  castShadow = true,
}: {
  args: [number, number, number];
  maps: HavenMaps;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  texel?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  receiveShadow?: boolean;
  castShadow?: boolean;
}) {
  const [w, h, d] = args;
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(w, h, d);
    scaleBoxUVs(g, w, h, d, texel);
    return g;
  }, [w, h, d, texel]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh
      geometry={geo}
      position={position}
      rotation={rotation}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    >
      <PbrMat maps={maps} color={color} emissive={emissive} emissiveIntensity={emissiveIntensity} />
    </mesh>
  );
}

export function HavenGltf({
  src,
  position,
  rotation,
  scale = 1,
}: {
  src: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
}) {
  const gltf = useLoader(GLTFLoader, src);
  const cloned = useMemo(() => {
    const root = cloneSkinned(gltf.scene);
    root.traverse((obj: THREE.Object3D) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return root;
  }, [gltf]);
  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
}

export function HavenSky() {
  const hdr = useLoader(RGBELoader, HAVEN.hdr);
  const { scene } = useThree();
  useLayoutEffect(() => {
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    const prev = scene.environment;
    scene.environment = hdr;
    scene.environmentIntensity = 0.32;
    return () => {
      scene.environment = prev;
    };
  }, [hdr, scene]);
  return null;
}

export function HavenTree({
  position,
  scale = 1,
  seed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  seed?: number;
}) {
  const bark = useHavenPbr("bark", [1, 2]);
  const leaf = useLoader(THREE.TextureLoader, "/polyhaven/tex/leaves/diff.png");
  useLayoutEffect(() => {
    leaf.colorSpace = THREE.SRGBColorSpace;
  }, [leaf]);
  const h = 5.6 + (seed % 7) * 0.5;
  const lean = ((seed % 5) - 2) * 0.028;
  const yaw = seed * 0.7;
  const canopy = h * 0.92;
  return (
    <group position={position} scale={scale} rotation={[0, yaw, lean]}>
      <mesh position={[0, h * 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.32, h * 0.72, 10]} />
        <PbrMat maps={bark} color="#c8b39a" />
      </mesh>
      {[
        [0.18, h * 0.52, 0.12, 0.55, 0.7, 0.35, 1.6],
        [-0.16, h * 0.62, -0.1, -0.45, 1.8, -0.4, 1.35],
        [0.08, h * 0.7, -0.18, 0.35, 2.6, 0.55, 1.2],
        [-0.12, h * 0.48, 0.16, -0.6, 0.4, 0.45, 1.1],
      ].map((b, i) => (
        <mesh
          key={`br-${i}`}
          position={[b[0], b[1], b[2]]}
          rotation={[b[3], b[4], b[5]]}
          castShadow
        >
          <cylinderGeometry args={[0.035, 0.09, b[6], 6]} />
          <PbrMat maps={bark} color="#c8b39a" />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={`c-${i}`}
          position={[
            Math.sin(i * 1.256) * 0.22,
            h * (0.68 + (i % 3) * 0.07),
            Math.cos(i * 1.256) * 0.22,
          ]}
          rotation={[0.15 * ((i % 2) - 0.5), (i * Math.PI) / 2.5, 0.12 * (i - 2)]}
          castShadow
        >
          <planeGeometry args={[canopy, canopy]} />
          <meshStandardMaterial
            map={leaf}
            alphaTest={0.38}
            transparent
            side={THREE.DoubleSide}
            roughness={0.82}
            metalness={0}
            envMapIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

