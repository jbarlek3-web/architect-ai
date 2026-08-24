import { useNavigate } from "@tanstack/react-router";
import { siteFromParcel } from "@/app/diligence";
import { money } from "@/app/lib";
import { enrichParcel } from "@/app/knowledge";
import { useAppState } from "@/app/state";
import type { ParcelIdentify } from "@/app/types";
import { Chip, Icon } from "./ui";

export function ParcelToast({
  hit,
  onClose,
  onUnderwrite,
}: {
  hit: ParcelIdentify;
  onClose: () => void;
  onUnderwrite: () => void;
}) {
  const nav = useNavigate();
  const { addCustomSite, setMapHit } = useAppState();
  const p = hit.parcel;
  const z = hit.zoning;
  const intel = enrichParcel(hit);
  return (
    <div className="pointer-events-auto glass-heavy rounded-xl w-full shadow-2xl animate-fade-up overflow-hidden">
      <div className="px-4 py-3 border-b border-hairline flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-mono text-xs uppercase tracking-widest text-tertiary-fixed">Live parcel</div>
          <h3 className="font-display text-lg font-semibold leading-tight truncate">
            {p.address ?? p.pin ?? "Unmatched point"}
          </h3>
          <p className="text-xs text-on-surface-variant truncate">
            {hit.jurisdiction.municipality ?? "—"} · {hit.jurisdiction.county ?? "PA"}
          </p>
        </div>
        <button className="p-2 min-h-11 min-w-11 text-on-surface-variant hover:text-on-surface" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      <div className="px-4 py-3 space-y-2 max-h-72 overflow-y-auto custom-scroll">
        <div className="flex flex-wrap gap-1.5">
          {z.name ? <Chip tone="blue">{z.name}</Chip> : null}
          {p.classCode ? <Chip>{p.classCode}</Chip> : null}
          {hit.flood.sfha ? <Chip tone="blue">SFHA {hit.flood.zone}</Chip> : <Chip tone="green">Not SFHA</Chip>}
          {hit.wetlands.present ? <Chip>Wetland</Chip> : null}
          {p.cleanGreen ? <Chip tone="green">Clean & Green</Chip> : null}
          {intel.deal ? <Chip tone="green">Pipeline {intel.deal.id}</Chip> : null}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {intel.screens.map((s) => (
            <Chip key={s.id} tone={s.result === "pass" ? "green" : s.result === "fail" ? "neutral" : "blue"}>
              {s.label} {s.result}
            </Chip>
          ))}
        </div>
        <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs font-mono">
          <dt className="text-on-surface-variant">PIN</dt>
          <dd className="text-right truncate">{p.pin ?? "—"}</dd>
          <dt className="text-on-surface-variant">Owner</dt>
          <dd className="text-right truncate">{p.owner ?? "—"}</dd>
          <dt className="text-on-surface-variant">Acres / SF</dt>
          <dd className="text-right">
            {p.acres != null ? p.acres.toFixed(3) : "—"} / {p.lotSf ? p.lotSf.toLocaleString() : "—"}
          </dd>
          <dt className="text-on-surface-variant">Assessed</dt>
          <dd className="text-right">{p.assessed != null ? money(p.assessed) : "—"}</dd>
          <dt className="text-on-surface-variant">Last sale</dt>
          <dd className="text-right">
            {p.salePrice != null ? money(p.salePrice) : "—"} {p.saleDate ? ` · ${p.saleDate}` : ""}
          </dd>
          <dt className="text-on-surface-variant">Year / stories</dt>
          <dd className="text-right">
            {p.yearBuilt ?? "—"} / {p.stories ?? "—"}
          </dd>
          <dt className="text-on-surface-variant">Setbacks F / S</dt>
          <dd className="text-right">
            {z.minFrontFt != null ? `${z.minFrontFt}′` : "—"} / {z.minSideFt != null ? `${z.minSideFt}′` : "—"}
          </dd>
          <dt className="text-on-surface-variant">Max height</dt>
          <dd className="text-right">{z.maxHeightFt != null ? `${z.maxHeightFt}′` : "—"}</dd>
          <dt className="text-on-surface-variant">Min lot</dt>
          <dd className="text-right">{z.minLotSf != null ? `${z.minLotSf.toLocaleString()} sf` : "—"}</dd>
          <dt className="text-on-surface-variant">Soil</dt>
          <dd className="text-right">{hit.soils.musym ?? "—"}</dd>
          <dt className="text-on-surface-variant">School</dt>
          <dd className="text-right truncate">{hit.jurisdiction.schoolDistrict ?? p.school ?? "—"}</dd>
          <dt className="text-on-surface-variant">USGS elev</dt>
          <dd className="text-right">{hit.elevFt != null ? `${hit.elevFt.toFixed(1)} ft` : "—"}</dd>
          {hit.nlcdClass ? (
            <>
              <dt className="text-on-surface-variant">NLCD</dt>
              <dd className="text-right truncate">{hit.nlcdClass}</dd>
            </>
          ) : null}
          {hit.hucName ? (
            <>
              <dt className="text-on-surface-variant">HUC12</dt>
              <dd className="text-right truncate">{hit.hucName}</dd>
            </>
          ) : null}
        </dl>
        {intel.office ? (
          <div className="rounded-lg border border-hairline bg-surface-container-lowest/50 p-2 text-xs">
            <div className="font-mono uppercase tracking-wider text-on-surface-variant mb-1">Planning office</div>
            <div className="font-medium">
              {intel.office.url ? (
                <a href={intel.office.url} target="_blank" rel="noreferrer" className="text-secondary hover:underline">
                  {intel.office.dept}
                </a>
              ) : (
                intel.office.dept
              )}
            </div>
            <div className="text-on-surface-variant">
              {intel.office.officer ?? "—"} · {intel.office.phone}
            </div>
            {intel.office.email ? <div className="text-on-surface-variant truncate">{intel.office.email}</div> : null}
            {intel.muni?.gap ? (
              <p className="text-on-surface-variant mt-1">York munis missing from Drive CSV — setbacks from YCPC GIS.</p>
            ) : null}
          </div>
        ) : null}
        {intel.deal ? (
          <div className="rounded-lg border border-hairline p-2 text-xs">
            <div className="font-mono uppercase tracking-wider text-tertiary mb-1">Live pipeline</div>
            <p>
              {intel.deal.hbu} · IRR {intel.deal.irr != null ? `${intel.deal.irr}%` : "—"}
            </p>
            <p className="text-on-surface-variant mt-1">{intel.deal.note}</p>
          </div>
        ) : null}
        {intel.screens.map((s) => (
          <p key={`${s.id}-n`} className="text-xs text-on-surface-variant">
            {s.label}: {s.note}
          </p>
        ))}
        {z.uses.length ? <p className="text-xs text-on-surface-variant">Uses: {z.uses.join(" · ")}</p> : null}
        {hit.flags.map((f) => (
          <p key={f} className="text-xs text-error flex gap-1">
            <Icon name="warning" size={14} /> {f}
          </p>
        ))}
        <p className="text-xs text-on-surface-variant">
          Layer:{" "}
          <a
            href={
              /ycpc|york county/i.test(hit.source)
                ? "https://www.ycpc.org/"
                : "https://www.pasda.psu.edu/"
            }
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:underline"
          >
            {hit.source}
          </a>
          {hit.mscHref ? (
            <>
              {" · "}
              <a href={hit.mscHref} target="_blank" rel="noreferrer" className="text-secondary hover:underline">
                FEMA MSC
              </a>
            </>
          ) : null}
          {" · "}
          <a
            href={`https://earthexplorer.usgs.gov/#map/15/${hit.lat.toFixed(5)}/${hit.lng.toFixed(5)}`}
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:underline"
          >
            EarthExplorer
          </a>
        </p>
      </div>
      <div className="px-4 py-3 border-t border-hairline space-y-2">
        <button
          onClick={() => {
            const site = siteFromParcel(hit);
            addCustomSite(site);
            setMapHit(hit);
            void nav({ to: "/diligence" });
          }}
          className="w-full min-h-11 bg-secondary-container text-on-secondary-container font-mono text-xs rounded-lg"
        >
          Add to DD & Risk
        </button>
        <button
          onClick={onUnderwrite}
          className="w-full min-h-11 border border-hairline font-mono text-xs rounded-lg text-on-surface"
        >
          Run full PASDA / HUD underwrite
        </button>
      </div>
    </div>
  );
}
