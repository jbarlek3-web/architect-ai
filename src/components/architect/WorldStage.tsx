import { useEffect, useState, type ComponentType } from "react";
import type { AssetId, ViewId } from "@/app/types";

type WorldProps = {
  view: ViewId;
  selected: AssetId | null;
  onSelect: (id: AssetId) => void;
  gis: boolean;
  precision: boolean;
};

const WORLD_SCENE_REV = "polyhaven-v4";

export function WorldStage(props: WorldProps) {
  const [World, setWorld] = useState<ComponentType<WorldProps> | null>(null);
  useEffect(() => {
    let live = true;
    void import("./World").then((mod) => {
      if (live) setWorld(() => mod.World);
    });
    return () => {
      live = false;
    };
  }, []);
  if (!World) {
    return <div className="absolute inset-0 z-0 bg-surface-container-lowest" />;
  }
  return <World key={WORLD_SCENE_REV} {...props} />;
}

if (import.meta.hot) {
  import.meta.hot.accept("./World", (mod) => {
    void mod;
  });
}