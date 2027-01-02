import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, MapControls } from "@react-three/drei";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { DILIGENCE_SITES } from "@/app/diligence";
import { PA_BOUNDS, WEST_YORK, project, unproject } from "@/app/geo";
import { KNOWLEDGE_DEALS } from "@/app/knowledge";
import { DEFAULT_LAYERS, type MapLayers } from "@/app/map-layers";
import { useAppState } from "@/app/state";
import type { MapLine, MapPoly, MapViewport, ParcelIdentify, TerrainGrid } from "@/app/types";
import { getMapViewport, getTerrainGrid, getTileCacheStats, identifyMapParcel } from "@/lib/map.functions";
import { quantizeBbox } from "@/app/tiles";

const EXAG = 3.2;

function elevAt(grid: TerrainGrid, lng: number, lat: number): number {
  const u = (lng - grid.west) / (grid.east - grid.west);
  const v = (grid.north - lat) / (grid.north - grid.south);
  const c = Math.max(0, Math.min(grid.cols - 1, Math.round(u * (grid.cols - 1))));
  const r = Math.max(0, Math.min(grid.rows - 1, Math.round(v * (grid.rows - 1))));
  return grid.heights[r * grid.cols + c] ?? 180;
}

function loadEsriTexture(
  bbox: { west: number; south: number; east: number; north: number },
  topo: boolean,
  onReady: (tex: THREE.Texture) => void,
) {
  const service = topo ? "World_Topo_Map" : "World_Imagery";
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    onReady(tex);
  };
  const w = 2048;
  const h = Math.max(768, Math.round((w * (bbox.north - bbox.south)) / (bbox.east - bbox.west)));
  img.src = `https://server.arcgisonline.com/ArcGIS/rest/services/${service}/MapServer/export?bbox=${bbox.west},${bbox.south},${bbox.east},${bbox.north}&bboxSR=4326&imageSR=4326&size=${w},${Math.min(h, 1536)}&format=jpg&f=image`;
  return () => {
    img.onload = null;
  };
}

function TerrainMesh({
  grid,
  texture,
  onPick,
}: {
  grid: TerrainGrid;
  texture: THREE.Texture | null;
  onPick: (lng: number, lat: number) => void;
}) {
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1, grid.cols - 1, grid.rows - 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const col = i % grid.cols;
      const row = Math.floor(i / grid.cols);
      const lng = grid.west + ((grid.east - grid.west) * col) / (grid.cols - 1);
      const lat = grid.north - ((grid.north - grid.south) * row) / (grid.rows - 1);
      const [x, z] = project(lng, lat);
      const y = (grid.heights[row * grid.cols + col] ?? 180) * EXAG;
      pos.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    return g;
  }, [grid]);

  useEffect(() => () => geom.dispose(), [geom]);

  return (
    <mesh
      geometry={geom}
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        const { lng, lat } = unproject(e.point.x, e.point.z);
        onPick(lng, lat);
      }}
    >
      <meshStandardMaterial
        map={texture ?? undefined}
        color={texture ? "#ffffff" : "#4a5a48"}
        roughness={0.92}
        metalness={0.02}
        side={THREE.FrontSide}
      />
    </mesh>
  );
}

function closedRing(ring: Array<[number, number]>): Array<[number, number]> {
  if (ring.length < 2) return ring;
  const a = ring[0];
  const b = ring[ring.length - 1];
  if (a[0] === b[0] && a[1] === b[1]) return ring;
  return [...ring, a];
}

/** GIS overlays are linework only. ShapeGeometry/Extrude on 28-pt PASDA rings
 * self-intersects and earcut paints opaque gray slabs over the satellite. */
function PolyOutlines({
  items,
  grid,
  color,
  yLift = 16,
  lineWidth = 1.2,
}: {
  items: MapPoly[];
  grid: TerrainGrid;
  color: string;
  yLift?: number;
  lineWidth?: number;
}) {
  return (
    <group>
      {items.map((poly) =>
        poly.rings.slice(0, 2).map((raw, i) => {
          const ring = closedRing(raw);
          if (ring.length < 3) return null;
          const pts = ring.map(([lng, lat]) => {
            const [x, z] = project(lng, lat);
            return new THREE.Vector3(x, elevAt(grid, lng, lat) * EXAG + yLift, z);
          });
          return (
            <Line
              key={`${poly.id}-${i}`}
              points={pts}
              color={poly.color ?? color}
              lineWidth={lineWidth}
              depthTest
              transparent
              opacity={0.92}
            />
          );
        }),
      )}
    </group>
  );
}

function LineSet({ items, grid, color, yLift }: { items: MapLine[]; grid: TerrainGrid; color: string; yLift: number }) {
  return (
    <group>
      {items.map((ln) => {
        if (ln.path.length < 2) return null;
        const pts = ln.path.map(([lng, lat]) => {
          const [x, z] = project(lng, lat);
          return new THREE.Vector3(x, elevAt(grid, lng, lat) * EXAG + yLift, z);
        });
        return <Line key={ln.id} points={pts} color={color} lineWidth={1.4} />;
      })}
    </group>
  );
}

function Pin({
  lng,
  lat,
  grid,
  color = "#69ff87",
  emissive = "#d9a441",
}: {
  lng: number;
  lat: number;
  grid: TerrainGrid;
  color?: string;
  emissive?: string;
}) {
  const [x, z] = project(lng, lat);
  const y = elevAt(grid, lng, lat) * EXAG + 24;
  return (
    <group position={[x, y, z]}>
      <mesh>
        <sphereGeometry args={[18, 16, 16]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 40, 0]}>
        <coneGeometry args={[10, 36, 8]} />
        <meshStandardMaterial color="#22c8e5" emissive="#22c8e5" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function estimateZoom(dist: number): number {
  if (dist > 160000) return 7;
  if (dist > 70000) return 9;
  if (dist > 28000) return 11;
  if (dist > 12000) return 13;
  if (dist > 4500) return 14;
  return 16;
}

/** One Esri export for the camera bbox — a tile grid leaves gray polygonal gaps when
 * some XYZ requests 404/rate-limit, and those holes follow warped tile edges. */
function ViewImagery({
  bbox,
  grid,
  topo,
  enabled,
  onPick,
}: {
  bbox: { west: number; south: number; east: number; north: number };
  grid: TerrainGrid;
  topo: boolean;
  enabled: boolean;
  onPick: (lng: number, lat: number) => void;
}) {
  const q = useMemo(() => quantizeBbox(bbox, 13), [bbox.west, bbox.south, bbox.east, bbox.north]);
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    if (!enabled) return;
    return loadEsriTexture(
      { west: q.west, south: q.south, east: q.east, north: q.north },
      topo,
      setTex,
    );
  }, [q.west, q.south, q.east, q.north, topo, enabled]);

  const geom = useMemo(() => {
    const cols = 32;
    const rows = 20;
    const g = new THREE.PlaneGeometry(1, 1, cols, rows);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const col = i % (cols + 1);
      const row = Math.floor(i / (cols + 1));
      const lng = q.west + ((q.east - q.west) * col) / cols;
      const lat = q.north - ((q.north - q.south) * row) / rows;
      const [x, z] = project(lng, lat);
      pos.setXYZ(i, x, elevAt(grid, lng, lat) * EXAG + 4, z);
    }
    g.computeVertexNormals();
    return g;
  }, [q.west, q.south, q.east, q.north, grid]);

  useEffect(() => () => geom.dispose(), [geom]);
  if (!enabled || !tex) return null;
  return (
    <mesh
      geometry={geom}
      renderOrder={1}
      onClick={(e) => {
        e.stopPropagation();
        const { lng, lat } = unproject(e.point.x, e.point.z);
        onPick(lng, lat);
      }}
    >
      <meshStandardMaterial map={tex} roughness={0.94} metalness={0} polygonOffset polygonOffsetFactor={-2} />
    </mesh>
  );
}

function BoundsWatcher({
  onBounds,
}: {
  onBounds: (bbox: { west: number; south: number; east: number; north: number }, zoom: number) => void;
}) {
  const { camera, controls } = useThree();
  const last = useRef(0);
  useFrame(() => {
    const now = performance.now();
    if (now - last.current < 850) return;
    last.current = now;
    const target = (controls as unknown as { target?: THREE.Vector3 } | null)?.target;
    const cx = target?.x ?? camera.position.x;
    const cz = target?.z ?? camera.position.z;
    const dist = target ? camera.position.distanceTo(target) : Math.max(800, camera.position.y);
    const half = Math.max(3200, Math.min(110000, dist * Math.tan(((camera as THREE.PerspectiveCamera).fov * Math.PI) / 360) * 1.85));
    const a = unproject(cx - half, cz - half);
    const b = unproject(cx + half, cz + half);
    onBounds(
      {
        west: Math.min(a.lng, b.lng),
        south: Math.min(a.lat, b.lat),
        east: Math.max(a.lng, b.lng),
        north: Math.max(a.lat, b.lat),
      },
      estimateZoom(dist),
    );
  });
  return null;
}

function Scene({
  grid,
  texture,
  layers,
  viewport,
  onPick,
  hit,
  onBounds,
  camBbox,
  extraPins,
}: {
  grid: TerrainGrid;
  texture: THREE.Texture | null;
  layers: MapLayers;
  viewport: MapViewport | null;
  onPick: (lng: number, lat: number) => void;
  hit: ParcelIdentify | null;
  onBounds: (bbox: { west: number; south: number; east: number; north: number }, zoom: number) => void;
  camBbox: { west: number; south: number; east: number; north: number };
  extraPins: Array<{ id: string; lat: number; lng: number }>;
}) {
  const showGround = layers.terrain || layers.imagery || layers.topo;
  return (
    <>
      <color attach="background" args={["#0b1014"]} />
      <fog attach="fog" args={["#10161c", 22000, 210000]} />
      <hemisphereLight args={["#c9d6e8", "#2a322c", 0.95]} />
      <ambientLight intensity={0.72} />
      <directionalLight position={[80000, 140000, 40000]} intensity={1.15} color="#fff4e0" />
      {showGround ? (
        <TerrainMesh
          grid={grid}
          texture={layers.imagery || layers.topo ? null : texture}
          onPick={onPick}
        />
      ) : null}
      <ViewImagery
        bbox={camBbox}
        grid={grid}
        topo={layers.topo}
        enabled={layers.imagery || layers.topo}
        onPick={onPick}
      />
      {viewport && layers.municipalities ? (
        <>
          <PolyOutlines items={viewport.counties} grid={grid} color="#b7c4ff" yLift={20} lineWidth={1.35} />
          <PolyOutlines items={viewport.municipalities} grid={grid} color="#d7dce6" yLift={16} lineWidth={1.15} />
        </>
      ) : null}
      {viewport && layers.flood ? (
        <PolyOutlines items={viewport.flood} grid={grid} color="#3d8bff" yLift={14} lineWidth={1.45} />
      ) : null}
      {viewport && layers.soils ? (
        <PolyOutlines items={viewport.soils} grid={grid} color="#c4a574" yLift={12} />
      ) : null}
      {viewport && layers.zoning ? (
        <PolyOutlines items={viewport.zoning} grid={grid} color="#6ea8ff" yLift={18} lineWidth={1.5} />
      ) : null}
      {viewport && layers.hydro ? (
        <>
          <PolyOutlines items={viewport.lakes} grid={grid} color="#4db2ff" yLift={13} lineWidth={1.4} />
          <PolyOutlines items={viewport.wetlands} grid={grid} color="#5dca8a" yLift={13} />
          <LineSet items={viewport.streams} grid={grid} color="#4db2ff" yLift={15} />
        </>
      ) : null}
      {viewport && layers.roads ? <LineSet items={viewport.roads} grid={grid} color="#d6d2c8" yLift={17} /> : null}
      {viewport && layers.rails ? <LineSet items={viewport.rails} grid={grid} color="#c9a227" yLift={18} /> : null}
      {viewport && layers.parcels ? (
        <PolyOutlines items={viewport.parcels} grid={grid} color="#69ff87" yLift={19} lineWidth={1.55} />
      ) : null}
      {KNOWLEDGE_DEALS.map((d) => (
        <group
          key={d.id}
          onClick={(e) => {
            e.stopPropagation();
            onPick(d.lng, d.lat);
          }}
        >
          <Pin lng={d.lng} lat={d.lat} grid={grid} color="#ffd166" emissive="#c9a227" />
        </group>
      ))}
      {extraPins.map((d) => (
        <group
          key={d.id}
          onClick={(e) => {
            e.stopPropagation();
            onPick(d.lng, d.lat);
          }}
        >
          <Pin lng={d.lng} lat={d.lat} grid={grid} />
        </group>
      ))}
      {hit ? <Pin lng={hit.lng} lat={hit.lat} grid={grid} /> : null}
      <BoundsWatcher onBounds={onBounds} />
    </>
  );
}

export function PaMap({
  layers = DEFAULT_LAYERS,
  onIdentify,
  onBusy,
  onCache,
}: {
  layers?: MapLayers;
  onIdentify: (hit: ParcelIdentify | null) => void;
  onBusy?: (busy: boolean) => void;
  onCache?: (line: string) => void;
}) {
  const { setMapFocus, mapFocus, customSites, setMapHit } = useAppState();
  const start = useRef(mapFocus ?? WEST_YORK);
  const [grid, setGrid] = useState<TerrainGrid | null>(null);
  const [satTex, setSatTex] = useState<THREE.Texture | null>(null);
  const [topoTex, setTopoTex] = useState<THREE.Texture | null>(null);
  const [viewport, setViewport] = useState<MapViewport | null>(null);
  const [hit, setHit] = useState<ParcelIdentify | null>(null);
  const [camBbox, setCamBbox] = useState({
    west: start.current.lng - 0.25,
    south: start.current.lat - 0.1,
    east: start.current.lng + 0.25,
    north: start.current.lat + 0.1,
  });
  const loadOnce = useRef(false);
  const lastKey = useRef("");

  const extraPins = useMemo(() => {
    const seen = new Set(KNOWLEDGE_DEALS.map((d) => `${d.lat.toFixed(4)}:${d.lng.toFixed(4)}`));
    return [...DILIGENCE_SITES, ...customSites]
      .filter((s) => {
        const k = `${s.lat.toFixed(4)}:${s.lng.toFixed(4)}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .map((s) => ({ id: s.id, lat: s.lat, lng: s.lng }));
  }, [customSites]);

  useEffect(() => {
    if (loadOnce.current) return;
    loadOnce.current = true;
    void getTerrainGrid().then(setGrid);
    loadEsriTexture(PA_BOUNDS, false, setSatTex);
    loadEsriTexture(PA_BOUNDS, true, setTopoTex);
    if (!mapFocus) setMapFocus(WEST_YORK);
  }, [setMapFocus, mapFocus]);

  const onBounds = useCallback(
    (bbox: { west: number; south: number; east: number; north: number }, zoom: number) => {
      setCamBbox(bbox);
      const q = quantizeBbox(bbox, zoom);
      const key = `${q.zoom}:${q.west.toFixed(3)}:${q.south.toFixed(3)}:${q.east.toFixed(3)}:${q.north.toFixed(3)}`;
      if (key === lastKey.current) return;
      lastKey.current = key;
      onBusy?.(true);
      void getMapViewport({ data: q })
        .then((vp) => {
          setViewport(vp);
          void getTileCacheStats().then((s) => {
            onCache?.(`PASDA ${s.hitRate}% hit · ${s.mem} keys · view export`);
          });
        })
        .finally(() => onBusy?.(false));
    },
    [onBusy, onCache],
  );

  useEffect(() => {
    const s = start.current;
    onBounds({ west: s.lng - 0.25, south: s.lat - 0.1, east: s.lng + 0.25, north: s.lat + 0.1 }, 13);
  }, [onBounds]);

  async function onPick(lng: number, lat: number) {
    setMapFocus({ lat, lng });
    onBusy?.(true);
    try {
      const report = await identifyMapParcel({ data: { lng, lat } });
      setHit(report);
      setMapHit(report);
      onIdentify(report);
    } catch {
      onIdentify(null);
    } finally {
      onBusy?.(false);
    }
  }

  useEffect(() => {
    if (!grid) return;
    const s = start.current;
    if (!KNOWLEDGE_DEALS.some((d) => Math.abs(d.lat - s.lat) < 0.002 && Math.abs(d.lng - s.lng) < 0.002)) return;
    onBusy?.(true);
    void identifyMapParcel({ data: { lng: s.lng, lat: s.lat } })
      .then((report) => {
        setHit(report);
        setMapHit(report);
        onIdentify(report);
      })
      .finally(() => onBusy?.(false));
  }, [grid, onIdentify, onBusy, setMapHit]);

  const [tx, tz] = project(start.current.lng, start.current.lat);
  const texture = layers.topo ? topoTex : satTex;

  if (!grid) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-surface-container-lowest text-on-surface-variant font-mono text-xs">
        Building Pennsylvania terrain…
      </div>
    );
  }

  return (
    <Canvas
      className="absolute inset-0 z-0"
      dpr={[1, 1.5]}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ position: [tx + 1600, 3800, tz + 2400], fov: 46, near: 12, far: 480000 }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(tx, 180, tz);
        gl.toneMappingExposure = 1.08;
      }}
    >
      <Scene
        grid={grid}
        texture={texture}
        layers={layers}
        viewport={viewport}
        onPick={onPick}
        hit={hit}
        onBounds={onBounds}
        camBbox={camBbox}
        extraPins={extraPins}
      />
      <MapControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        maxPolarAngle={Math.PI / 2.12}
        minDistance={90}
        maxDistance={240000}
        target={[tx, 160, tz]}
      />
    </Canvas>
  );
}
