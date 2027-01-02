import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { WorldStage } from "@/components/architect/WorldStage";
import { Icon } from "@/components/architect/ui";
import { ASSET_LIST, INTENTS } from "@/app/data";
import { looksLikePaAddress, usePaLookup } from "@/app/pa";
import { pathForView, useAppState, viewForAsset } from "@/app/state";

export function Home() {
  const nav = useNavigate();
  const { gis, explorerMode, selectedId, setSelectedId, setOverlay } = useAppState();
  const [q, setQ] = useState("");
  const lookup = usePaLookup();

  function go(query: string) {
    const trimmed = query.trim();
    const hit = ASSET_LIST.find((a) =>
      [a.name, a.address, a.district].join(" ").toLowerCase().includes(trimmed.toLowerCase()),
    );
    if (hit) {
      setSelectedId(hit.id);
      void nav({ to: pathForView(viewForAsset(hit.id)) });
      return;
    }
    if (looksLikePaAddress(trimmed)) {
      void lookup(trimmed);
      return;
    }
    setOverlay("search");
  }

  return (
    <div className="relative h-full">
      <WorldStage
        view="home"
        selected={selectedId}
        onSelect={(id) => {
          setSelectedId(id);
          void nav({ to: pathForView(viewForAsset(id)) });
        }}
        gis={gis}
        precision={explorerMode === "precision"}
      />
      <div className="absolute inset-0 z-20 flex items-start md:items-center justify-center pointer-events-none px-4 py-6 overflow-y-auto custom-scroll">
        <div className="glass-heavy pointer-events-auto p-6 md:p-10 rounded-2xl w-full max-w-5xl border border-hairline animate-fade-up my-auto">
          <div className="text-center mb-8">
            <img src="/logo-mark.svg" alt="Architect AI" className="mx-auto mb-4 h-24 w-24 md:h-28 md:w-28 rounded-2xl border border-hairline object-cover shadow-[0_0_48px_rgb(34_200_229/0.25)]" />
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.28em] text-secondary mb-3">
              3D Districts <span className="text-tertiary">•</span> Underwriting <span className="text-tertiary">•</span> PA Data
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold mb-3">What are you trying to solve?</h1>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Select an objective, or type a Pennsylvania street address to underwrite from PASDA, FEMA MSC, USGS 3DEP, HUD GIS, FHFA, and FRED.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {INTENTS.map((intent) => (
              <button
                key={intent.id}
                onClick={() => {
                  if (intent.id === "library") {
                    setOverlay("library");
                    return;
                  }
                  nav({ to: pathForView(intent.view) });
                }}
                className={`group glass-panel rounded-xl p-5 flex flex-col items-start gap-4 text-left hover:border-secondary-container/70 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgb(34_200_229/0.15)] border border-hairline transition-all min-h-11 ${
                  intent.id === "help" ? "bg-secondary-container/10 border-tertiary/40" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-surface-container-highest/80 flex items-center justify-center border border-hairline group-hover:bg-secondary-container/15">
                  <Icon name={intent.icon} className="text-secondary group-hover:text-tertiary-fixed" />
                </div>
                <span className="font-medium">{intent.label}</span>
              </button>
            ))}
          </div>
          <form
            className="mt-8 pt-6 border-t border-hairline"
            onSubmit={(e) => {
              e.preventDefault();
              go(q);
            }}
          >
            <div className="relative max-w-xl mx-auto">
              <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full bg-surface-container-lowest/40 border border-hairline rounded-lg py-4 pl-12 pr-4 outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/30 text-on-surface"
                placeholder="PA address — e.g. 508 Main St, Harrisburg, PA 17101"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
