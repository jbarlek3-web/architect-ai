import { useNavigate } from "@tanstack/react-router";
import { WorldStage } from "@/components/architect/WorldStage";
import { Chip, Icon, Panel } from "@/components/architect/ui";
import { PIPELINE } from "@/app/data";
import { KNOWLEDGE_DEALS } from "@/app/knowledge";
import { money, pct } from "@/app/lib";
import { pathForView, useAppState, viewForAsset } from "@/app/state";
import type { AssetId } from "@/app/types";

export function Operations() {
  const nav = useNavigate();
  const { gis, explorerMode, setSelectedId, setMapFocus } = useAppState();
  const value = PIPELINE.reduce((s, d) => s + d.value, 0);
  const occupied = PIPELINE.filter((d) => d.kind === "multifamily");
  const occ = occupied.reduce((s, d) => s + d.occupancy, 0) / occupied.length;
  const health = PIPELINE.reduce((s, d) => s + d.health, 0) / PIPELINE.length;

  return (
    <div className="relative h-full">
      <WorldStage view="operations" selected={null} onSelect={() => {}} gis={gis} precision={explorerMode === "precision"} />
      <div className="absolute inset-0 z-20 p-4 md:p-8 overflow-y-auto custom-scroll pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-secondary">Operations</p>
              <h1 className="font-display text-3xl font-bold">Portfolio command</h1>
            </div>
            <Chip tone="live">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse" /> LIVE
            </Chip>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Portfolio value", value: money(value, true), icon: "landmark" as const },
              { label: "Occupancy", value: pct(occ, 0), icon: "building" as const },
              { label: "Portfolio health", value: pct(health, 0), icon: "heart" as const },
              { label: "Active deals", value: String(PIPELINE.length), icon: "analytics" as const },
            ].map((k) => (
              <Panel key={k.label} className="p-4">
                <div className="flex items-center gap-2 text-on-surface-variant text-xs uppercase tracking-wider font-mono mb-2">
                  <Icon name={k.icon} size={16} /> {k.label}
                </div>
                <div className="font-display text-2xl">{k.value}</div>
              </Panel>
            ))}
          </div>
          <Panel className="overflow-hidden">
            <div className="px-4 py-3 border-b border-hairline font-mono text-xs uppercase tracking-wider">Deal pipeline</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-on-surface-variant font-mono text-xs uppercase">
                  <tr>
                    <th className="text-left px-4 py-2 font-medium">Asset</th>
                    <th className="text-left px-4 py-2 font-medium">Stage</th>
                    <th className="text-right px-4 py-2 font-medium">Value</th>
                    <th className="text-right px-4 py-2 font-medium hidden md:table-cell">Yield</th>
                    <th className="text-right px-4 py-2 font-medium hidden md:table-cell">Health</th>
                  </tr>
                </thead>
                <tbody>
                  {PIPELINE.map((deal) => (
                    <tr
                      key={deal.id}
                      className="border-t border-hairline hover:bg-on-surface/5 cursor-pointer"
                      onClick={() => {
                        if (deal.id === "central" || deal.id === "elm" || deal.id === "highland") {
                          setSelectedId(deal.id as AssetId);
                          void nav({ to: pathForView(viewForAsset(deal.id as AssetId)) });
                          return;
                        }
                        const live = KNOWLEDGE_DEALS.find((d) => d.id === deal.id);
                        if (live) {
                          setMapFocus({ lat: live.lat, lng: live.lng });
                          void nav({ to: "/map" });
                        }
                      }}
                    >
                      <td className="px-4 py-3">
                        <div className="font-medium">{deal.name}</div>
                        <div className="text-xs text-on-surface-variant capitalize">{deal.kind}</div>
                      </td>
                      <td className="px-4 py-3">
                        <Chip tone={deal.stage === "Closed" ? "green" : "blue"}>{deal.stage}</Chip>
                      </td>
                      <td className="px-4 py-3 text-right font-mono">{money(deal.value, true)}</td>
                      <td className="px-4 py-3 text-right font-mono hidden md:table-cell">
                        {deal.yield ? pct(deal.yield, 2) : "—"}
                      </td>
                      <td className="px-4 py-3 text-right hidden md:table-cell">
                        <div className="inline-flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                            <div className="h-full bg-tertiary" style={{ width: `${deal.health}%` }} />
                          </div>
                          <span className="font-mono text-xs">{deal.health}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
