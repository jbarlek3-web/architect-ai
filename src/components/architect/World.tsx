import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ASSETS, EXPLORER_CAMERA, OPERATIONS_CAMERA } from "@/app/data";
import { mulberry32 } from "@/app/lib";
import type { AssetId, CameraPose, ViewId } from "@/app/types";
import { HavenSky, PbrMat, UvBox, useHavenPbr } from "./HavenKit";
import {
  FacadeBuilding,
  FourplexDressing,
  HouseDressing,
  HouseWindows,
  LotDressing,
  WorldDressing,
} from "./HavenBuildings";

type Filler = {
  x: number;
  z: number;
  cols: number;
  rows: number;
  stories: number;
  kind: "apt" | "factory";
  tone: number;
};

function poseFor(view: ViewId, selected: AssetId | null): CameraPose {
  if (view === "operations") return OPERATIONS_CAMERA;
  if (selected && ASSETS[selected]) return ASSETS[selected].camera;
  if (view === "feasibility") return ASSETS.central.camera;
  if (view === "diligence") return ASSETS.central.camera;
  if (view === "residential") return ASSETS.elm.camera;
  if (view === "multifamily") return ASSETS.highland.camera;
  return EXPLORER_CAMERA;
}

function overlapsHero(x: number, z: number): boolean {
  const heroes: Array<[number, number, number]> = [
    [ASSETS.central.world[0], ASSETS.central.world[2], 18],
    [ASSETS.elm.world[0], ASSETS.elm.world[2], 16],
    [ASSETS.highland.world[0], ASSETS.highland.world[2], 20],
  ];
  return heroes.some(([hx, hz, r]) => Math.hypot(x - hx, z - hz) < r);
}

function generateFillers(count: number): Filler[] {
  const rand = mulberry32(1205);
  const out: Filler[] = [];
  let i = 0;
  while (out.length < count && i < 400) {
    i += 1;
    const x = Math.round((rand() - 0.5) * 90);
    const z = Math.round((rand() - 0.5) * 90);
    if (Math.abs(x) % 20 < 6 || Math.abs(z) % 20 < 6) continue;
    if (overlapsHero(x, z)) continue;
    const tone = rand();
    out.push({
      x,
      z,
      cols: 1 + Math.floor(rand() * 3),
      rows: 1 + Math.floor(rand() * 2),
      stories: 1 + Math.floor(rand() * 4),
      kind: tone > 0.58 ? "factory" : "apt",
      tone,
    });
  }
  return out;
}

function CameraRig({ pose, live }: { pose: CameraPose; live: boolean }) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(...pose.target));
  const dest = useRef(new THREE.Vector3(...pose.position));
  const target = useRef(new THREE.Vector3(...pose.target));
  const until = useRef(0);
  const key = pose.position.join(",") + pose.target.join(",");

  useEffect(() => {
    until.current = performance.now() + 1800;
    dest.current.set(...pose.position);
    target.current.set(...pose.target);
  }, [key, pose.position, pose.target]);

  useFrame((_, delta) => {
    if (!live || performance.now() > until.current) return;
    const d = Math.min(delta, 0.1);
    const t = 1 - Math.exp(-4 * d);
    camera.position.lerp(dest.current, t);
    look.current.lerp(target.current, t);
    camera.lookAt(look.current);
  });
  return null;
}

function VacantLot({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  const [x, , z] = ASSETS.central.world;
  const mud = useHavenPbr("mud", [3, 4]);
  return (
    <group
      position={[x, 0, z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]} receiveShadow>
        <planeGeometry args={[12, 18]} />
        <PbrMat maps={mud} color={selected ? "#9aaa88" : "#c4b8a4"} />
      </mesh>
      <Line
        points={[
          [-6, 0.08, -9],
          [6, 0.08, -9],
          [6, 0.08, 9],
          [-6, 0.08, 9],
          [-6, 0.08, -9],
        ]}
        color={selected ? "#d9a441" : "#22c8e5"}
      />
      {[
        [-6, -9],
        [6, -9],
        [6, 9],
        [-6, 9],
      ].map(([px, pz]) => (
        <mesh key={`${px}-${pz}`} position={[px, 0.7, pz]}>
          <boxGeometry args={[0.18, 1.4, 0.18]} />
          <meshStandardMaterial
            color="#c6c6c9"
            emissive={selected ? "#d9a441" : "#22c8e5"}
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

function House({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  const [x, , z] = ASSETS.elm.world;
  const brick = useHavenPbr("brick", [1, 1]);
  const roof = useHavenPbr("roof", [1, 1]);
  const asphalt = useHavenPbr("asphalt", [2, 2]);
  return (
    <group
      position={[x, 0, z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <UvBox
        args={[8.2, 6.2, 7]}
        maps={brick}
        position={[0, 3.1, 0]}
        color={selected ? "#c4a894" : "#b08978"}
        emissive={selected ? "#1d3a28" : "#1a1410"}
        emissiveIntensity={selected ? 0.22 : 0.05}
        texel={2.2}
      />
      <HouseWindows />
      <UvBox
        args={[5.1, 0.18, 7.45]}
        maps={roof}
        position={[-1.85, 7.15, 0]}
        rotation={[0, 0, 0.52]}
        texel={1.5}
      />
      <UvBox
        args={[5.1, 0.18, 7.45]}
        maps={roof}
        position={[1.85, 7.15, 0]}
        rotation={[0, 0, -0.52]}
        texel={1.5}
      />
      <UvBox args={[0.7, 1.4, 0.7]} maps={brick} position={[-2.5, 7.7, -1.8]} texel={0.8} />
      <UvBox
        args={[3.2, 2.6, 3.6]}
        maps={brick}
        position={[5.6, 1.3, 2.2]}
        texel={1.8}
        color={selected ? "#c4a894" : "#b08978"}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6.5, 0.05, 2]} receiveShadow>
        <planeGeometry args={[6, 4]} />
        <PbrMat maps={asphalt} />
      </mesh>
    </group>
  );
}

function Fourplex({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  const [x, , z] = ASSETS.highland.world;
  const concrete = useHavenPbr("concrete", [1, 1]);
  const asphalt = useHavenPbr("asphalt", [4, 4]);
  const roof = useHavenPbr("roof", [1, 1]);
  const units: Array<[number, number]> = [
    [-4, -4],
    [4, -4],
    [-4, 4],
    [4, 4],
  ];
  return (
    <group
      position={[x, 0, z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {units.map(([ux, uz], i) => (
        <FacadeBuilding
          key={i}
          cols={2}
          rows={2}
          stories={2}
          kind="apt"
          position={[ux, 0, uz]}
          selected={selected}
          body={concrete}
          roof={roof}
          color={selected ? "#d5dde6" : "#ffffff"}
        />
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <PbrMat maps={asphalt} color={selected ? "#c8d4e4" : "#ffffff"} />
      </mesh>
      <Line
        points={[
          [-11, 0.12, -11],
          [11, 0.12, -11],
          [11, 0.12, 11],
          [-11, 0.12, 11],
          [-11, 0.12, -11],
        ]}
        color={selected ? "#d9a441" : "#22c8e5"}
      />
    </group>
  );
}

function FillerCity() {
  const fillers = useMemo(() => generateFillers(12), []);
  const brick = useHavenPbr("brick", [1, 1]);
  const concrete = useHavenPbr("concrete", [1, 1]);
  const roof = useHavenPbr("roof", [1, 1]);
  return (
    <group>
      {fillers.map((b, i) => (
        <FacadeBuilding
          key={i}
          cols={b.cols}
          rows={b.rows}
          stories={b.stories}
          kind={b.kind}
          position={[b.x, 0, b.z]}
          body={b.kind === "factory" ? brick : concrete}
          roof={roof}
          color={b.kind === "factory" ? "#b08978" : "#e4e0d8"}
        />
      ))}
    </group>
  );
}

function Roads() {
  const asphaltX = useHavenPbr("asphalt", [36, 1]);
  const asphaltZ = useHavenPbr("asphalt", [1, 36]);
  const segs = [];
  for (let i = -4; i <= 4; i++) {
    segs.push(
      <mesh key={`x-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, i * 20]} receiveShadow>
        <planeGeometry args={[180, 2.6]} />
        <PbrMat maps={asphaltX} />
      </mesh>,
      <mesh key={`z-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[i * 20, 0.031, 0]} receiveShadow>
        <planeGeometry args={[2.6, 180]} />
        <PbrMat maps={asphaltZ} />
      </mesh>,
    );
  }
  return <group>{segs}</group>;
}

function Ground() {
  const grass = useHavenPbr("grass", [28, 28]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[220, 220]} />
      <PbrMat maps={grass} color="#d5e0c8" />
    </mesh>
  );
}

function Scene({
  selected,
  onSelect,
  gis,
}: {
  selected: AssetId | null;
  onSelect: (id: AssetId) => void;
  gis: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#0c0f10"]} />
      <fog attach="fog" args={["#14181c", 90, 220]} />
      <HavenSky />
      <hemisphereLight args={["#8aa4c8", "#2a3038", 0.55]} />
      <ambientLight intensity={0.42} color="#c5d0dc" />
      <directionalLight
        position={[40, 70, 28]}
        intensity={1.35}
        castShadow
        color="#f2f5ff"
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.00025}
      >
        <orthographicCamera attach="shadow-camera" args={[-80, 80, 80, -80, 1, 200]} />
      </directionalLight>
      <directionalLight position={[-50, 30, -20]} intensity={0.35} color="#7ea0d0" />
      <pointLight position={[2, 8, 6]} intensity={selected === "central" ? 6 : 1.4} color="#d9a441" distance={30} />
      <pointLight position={[36, 8, -22]} intensity={selected === "elm" ? 6 : 1.4} color="#b7c4ff" distance={28} />
      <pointLight position={[-30, 10, 26]} intensity={selected === "highland" ? 8 : 2} color="#22c8e5" distance={36} />

      <Ground />
      {gis ? <gridHelper args={[200, 50, "#3d6ad4", "#2a3138"]} position={[0, 0.01, 0]} /> : null}
      <Roads />
      <FillerCity />
      <VacantLot selected={selected === "central"} onSelect={() => onSelect("central")} />
      <House selected={selected === "elm"} onSelect={() => onSelect("elm")} />
      <Fourplex selected={selected === "highland"} onSelect={() => onSelect("highland")} />
      <Suspense fallback={null}>
        <WorldDressing />
        <LotDressing />
        <HouseDressing />
        <FourplexDressing />
      </Suspense>
    </>
  );
}

export function World({
  view,
  selected,
  onSelect,
  gis,
  precision,
}: {
  view: ViewId;
  selected: AssetId | null;
  onSelect: (id: AssetId) => void;
  gis: boolean;
  precision: boolean;
}) {
  const pose = poseFor(view, selected);
  return (
    <Canvas
      className="absolute inset-0 z-0"
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 0.92;
      }}
      camera={{ position: pose.position, fov: 46, near: 0.1, far: 400 }}
    >
      <Suspense fallback={null}>
        <Scene selected={selected} onSelect={onSelect} gis={gis} />
      </Suspense>
      <CameraRig pose={pose} live />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={precision ? 0.08 : 0.12}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI / 2.15}
        minDistance={12}
        maxDistance={130}
        target={pose.target}
      />
    </Canvas>
  );
}
