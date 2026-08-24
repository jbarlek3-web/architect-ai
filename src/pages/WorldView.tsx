import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LandPanel, MultifamilyPanel, ResidentialPanel } from "@/components/architect/AssetPanels";
import { PaReportPanel } from "@/components/architect/PaReport";
import { WorldStage } from "@/components/architect/WorldStage";
import { pathForView, useAppState, viewForAsset } from "@/app/state";
import type { AssetId, ViewId } from "@/app/types";

const DEFAULTS: Record<string, AssetId> = {
  feasibility: "central",
  residential: "elm",
  multifamily: "highland",
};

export function WorldView({ view }: { view: ViewId }) {
  const nav = useNavigate();
  const { selectedId, setSelectedId, gis, explorerMode, liveReport, lookupBusy, lookupError } = useAppState();

  useEffect(() => {
    const fallback = DEFAULTS[view];
    if (fallback) setSelectedId(fallback);
  }, [view, setSelectedId]);

  return (
    <div className="relative h-full">
      <WorldStage
        view={view}
        selected={selectedId}
        onSelect={(id) => {
          setSelectedId(id);
          void nav({ to: pathForView(viewForAsset(id)) });
        }}
        gis={gis}
        precision={explorerMode === "precision"}
      />
      {liveReport || lookupBusy || lookupError ? (
        <div className="pointer-events-none absolute inset-0 z-30 p-4 md:p-8 flex items-start">
          <PaReportPanel />
        </div>
      ) : null}
      {view === "explorer" && !liveReport ? (
        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-20 glass-panel rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider text-on-surface-variant">
          Click a lit parcel — or search a Pennsylvania address
        </div>
      ) : null}
      {view === "feasibility" && !liveReport ? <LandPanel /> : null}
      {view === "residential" ? <ResidentialPanel /> : null}
      {view === "multifamily" ? <MultifamilyPanel /> : null}
    </div>
  );
}
