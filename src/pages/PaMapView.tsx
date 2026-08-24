import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MapStage } from "@/components/architect/MapStage";
import { ParcelToast } from "@/components/architect/ParcelToast";
import { DEFAULT_LAYERS, type MapLayers } from "@/app/map-layers";
import { usePaLookup } from "@/app/pa";
import { useAppState } from "@/app/state";
import type { ParcelIdentify } from "@/app/types";

const LAYER_META: Array<{ key: keyof MapLayers; label: string }> = [
  { key: "imagery", label: "Imagery" },
  { key: "topo", label: "USGS topo" },
  { key: "naip", label: "NAIP" },
  { key: "terrain", label: "Terrain" },
  { key: "parcels", label: "Parcels" },
  { key: "zoning", label: "Zoning" },
  { key: "roads", label: "Roads" },
  { key: "rails", label: "Rail" },
  { key: "hydro", label: "Hydro" },
  { key: "flood", label: "Flood" },
  { key: "soils", label: "Soils" },
  { key: "municipalities", label: "Boundaries" },
];

export function PaMapView() {
  const nav = useNavigate();
  const lookup = usePaLookup();
  const { lookupBusy, mapFocus, setOverlay } = useAppState();
  const [layers, setLayers] = useState<MapLayers>(DEFAULT_LAYERS);
  const [hit, setHit] = useState<ParcelIdentify | null>(null);
  const [busy, setBusy] = useState(false);
  const [cacheLine, setCacheLine] = useState("warming tile cache");
  const lat = hit?.lat ?? mapFocus?.lat ?? 39.9546;
  const lng = hit?.lng ?? mapFocus?.lng ?? -76.751;

  return (
    <div className="relative h-full overflow-hidden">
      <MapStage layers={layers} onIdentify={setHit} onBusy={setBusy} onCache={setCacheLine} />
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="absolute top-3 left-3 md:top-5 md:left-5 flex flex-wrap gap-2 pointer-events-auto max-w-[min(100%,42rem)] pr-4">
          <div className="glass-panel rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest text-tertiary">
            Pennsylvania 3D · York live
          </div>
          <button
            onClick={() => setOverlay("library")}
            className="glass-panel rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest text-on-surface-variant pointer-events-auto min-h-11"
          >
            Zoning library
          </button>
          {(busy || lookupBusy) && (
            <div className="glass-panel rounded-full px-3 py-2 font-mono text-xs text-secondary">Querying layers…</div>
          )}
        </div>
        <div className="absolute top-3 right-3 md:top-5 md:right-5 pointer-events-none">
          <div className="glass-panel rounded-lg px-3 py-2 font-mono text-xs text-on-surface-variant text-right">
            <div>
              {lat.toFixed(4)}° N · {Math.abs(lng).toFixed(4)}° W
            </div>
            <div className="text-tertiary uppercase tracking-widest mt-0.5">{cacheLine}</div>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 md:bottom-5 md:left-5 pointer-events-auto max-w-[min(100%,28rem)]">
          <div className="glass-panel rounded-xl p-3">
            <div className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1">Datasets</div>
            <p className="text-xs text-on-surface-variant mb-2 leading-snug">
              Vectors are outlines so satellite stays visible. Click a lot to pin it on DD & Risk.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {LAYER_META.map((l) => (
                <button
                  key={l.key}
                  onClick={() => setLayers((prev) => ({ ...prev, [l.key]: !prev[l.key] }))}
                  className={`px-3 py-2 rounded-full text-xs font-mono min-h-11 border ${
                    layers[l.key]
                      ? "bg-secondary-container text-on-secondary-container border-secondary-container"
                      : "border-hairline text-on-surface-variant"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 md:bottom-5 md:right-5 pointer-events-auto w-[min(100%,22rem)]">
          {hit ? (
            <ParcelToast
              hit={hit}
              onClose={() => setHit(null)}
              onUnderwrite={() => {
                const q = hit.parcel.address
                  ? `${hit.parcel.address}, ${hit.jurisdiction.municipality ?? "York"}, PA`
                  : "";
                if (q.length > 8) void lookup(q);
                else void nav({ to: "/feasibility" });
              }}
            />
          ) : (
            <div className="glass-panel rounded-full px-4 py-2 font-mono text-xs text-on-surface-variant">
              Click a lot — PIN, zoning, setbacks, add to DD
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
