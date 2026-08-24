import { useEffect, useState, type ComponentType } from "react";
import type { DiligencePack } from "@/app/diligence";

const MASSING_SCENE_REV = "polyhaven-v3";

export function MassingStage({ pack }: { pack: DiligencePack }) {
  const [Scene, setScene] = useState<ComponentType<{ pack: DiligencePack }> | null>(null);
  useEffect(() => {
    let live = true;
    void import("./Massing").then((mod) => {
      if (live) setScene(() => mod.Massing);
    });
    return () => {
      live = false;
    };
  }, []);
  if (!Scene) {
    return (
      <div className="absolute inset-0 bg-surface-container-lowest flex items-center justify-center font-mono text-xs uppercase tracking-wider text-on-surface-variant">
        Loading massing
      </div>
    );
  }
  return <Scene key={MASSING_SCENE_REV} pack={pack} />;
}

if (import.meta.hot) {
  import.meta.hot.accept("./Massing", (mod) => {
    void mod;
  });
}