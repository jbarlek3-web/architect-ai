import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import type { DiligencePack, SchemeId } from "@/app/diligence";
import { HavenSky, PbrMat, UvBox, useHavenPbr } from "./HavenKit";
import { MassingDressing } from "./HavenBuildings";

function unitsFor(pack: DiligencePack): Array<{ x: number; z: number; h: number; w: number; d: number }> {
  const n = Math.min(pack.tweaks.units, pack.acres > 10 ? 48 : pack.acres > 1 ? 28 : 8);
  const cols = Math.max(2, Math.round(Math.sqrt(n * 1.15)));
  const gap = pack.scheme.product === "SFR" ? 3.1 : 2.05;
  const w = pack.scheme.product === "SFR" ? 2.2 : pack.scheme.product === "MF" ? 3.6 : 1.7;
  const d = pack.scheme.product === "SFR" ? 2.6 : 2.0;
  const h = pack.scheme.stories * 1.35;
  const out: Array<{ x: number; z: number; h: number; w: number; d: number }> = [];
  for (let i = 0; i < n; i += 1) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    out.push({
      x: (col - cols / 2) * gap,
      z: (row - n / cols / 2) * (gap + 0.4),
      h,
      w,
      d,
    });
  }
  return out;
}

function colorFor(scheme: SchemeId): string {
  if (scheme === "a") return "#c8e6cf";
  if (scheme === "b") return "#c5ceea";
  return "#c9c4bc";
}

function MassingScene({ pack }: { pack: DiligencePack }) {
  const boxes = useMemo(() => unitsFor(pack), [pack]);
  const color = colorFor(pack.scheme.id);
  const tilt = (pack.slope.avgPct / 100) * 0.9;
  const grass = useHavenPbr("grass", [8, 8]);
  const brick = useHavenPbr("brick", [1, 1]);
  const concrete = useHavenPbr("concrete", [1, 1]);
  const roof = useHavenPbr("roof", [1, 1]);
  const body = pack.scheme.product === "MF" ? concrete : brick;

  return (
    <>
      <color attach="background" args={["#0c0f10"]} />
      <HavenSky />
      <ambientLight intensity={0.5} />
      <directionalLight position={[12, 18, 8]} intensity={1.45} castShadow>
        <orthographicCamera attach="shadow-camera" args={[-20, 20, 20, -20, 1, 60]} />
      </directionalLight>
      <hemisphereLight args={["#b7c4ff", "#191c1d", 0.28]} />
      <group rotation={[-tilt, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[80, 80]} />
          <PbrMat maps={grass} color="#c5d4b0" />
        </mesh>
        {boxes.map((b, i) => (
          <group key={i} position={[b.x, 0, b.z]}>
            <UvBox args={[b.w, b.h, b.d]} maps={body} position={[0, b.h / 2, 0]} color={color} texel={1} />
            <UvBox
              args={[b.w + 0.12, 0.12, b.d + 0.12]}
              maps={roof}
              position={[0, b.h + 0.06, 0]}
              texel={1.4}
              castShadow={false}
            />
          </group>
        ))}
        <Suspense fallback={null}>
          <MassingDressing product={pack.scheme.product} />
        </Suspense>
      </group>
      <Grid
        infiniteGrid
        fadeDistance={48}
        sectionColor="#323536"
        cellColor="#282a2b"
        cellSize={1}
        sectionSize={6}
        position={[0, 0, 0]}
      />
    </>
  );
}

export function Massing({ pack }: { pack: DiligencePack }) {
  return (
    <Canvas
      camera={{ position: [14, 11, 16], fov: 40 }}
      dpr={[1, 1.75]}
      shadows
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <MassingScene pack={pack} />
      </Suspense>
      <OrbitControls enablePan={false} minDistance={8} maxDistance={42} maxPolarAngle={Math.PI / 2.15} />
    </Canvas>
  );
}
