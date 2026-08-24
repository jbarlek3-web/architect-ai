import { useEffect, useState, type ComponentType } from "react";
import type { MapLayers } from "@/app/map-layers";
import type { ParcelIdentify } from "@/app/types";

type Props = {
  layers: MapLayers;
  onIdentify: (hit: ParcelIdentify | null) => void;
  onBusy?: (busy: boolean) => void;
  onCache?: (line: string) => void;
};

/** Bump when PaMap overlay contract changes so the dynamic import cannot keep a stale scene. */
const MAP_SCENE_REV = "view-export-v4";

export function MapStage(props: Props) {
  const [Map, setMap] = useState<ComponentType<Props> | null>(null);
  useEffect(() => {
    let live = true;
    void import("./PaMap").then((m) => {
      if (live) setMap(() => m.PaMap);
    });
    return () => {
      live = false;
    };
  }, []);
  if (!Map) {
    return (
      <div className="absolute inset-0 z-0 grid place-items-center bg-surface-container-lowest font-mono text-xs text-on-surface-variant">
        Loading 3D map…
      </div>
    );
  }
  return <Map key={MAP_SCENE_REV} {...props} />;
}

if (import.meta.hot) {
  import.meta.hot.accept("./PaMap", (mod) => {
    void mod;
  });
}
