import { LAND } from '@/app/data'
import { siteFromReport } from '@/app/diligence'
import { landModel, money, pct } from '@/app/lib'
import { useAppState } from '@/app/state'
import { useNavigate } from '@tanstack/react-router'
import { Chip, Icon, Panel } from './ui'

function Row({ label, value }: { label: string; value: string | number | null | undefined }) {
  const text = value === null || value === undefined || value === '' ? '—' : String(value)
  return (
    <div className="flex justify-between gap-4 text-sm py-1">
      <span className="text-on-surface-variant">{label}</span>
      <span className="font-mono text-right">{text}</span>
    </div>
  )
}

export function PaReportPanel() {
  const nav = useNavigate()
  const { liveReport, lookupBusy, lookupError, setLiveReport, addCustomSite } = useAppState()
  if (lookupBusy) {
    return (
      <Panel className="pointer-events-auto p-5 max-w-[520px]">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-secondary">
          <Icon name="spinner" className="animate-spin" /> Querying PASDA, FEMA MSC, USGS, HUD, FRED
        </div>
        <p className="text-sm text-on-surface-variant mt-2">Parcel, flood, QCT/DDA, LIHTC, FHA IIF, house-price index…</p>
      </Panel>
    )
  }
  if (lookupError) {
    return (
      <Panel className="pointer-events-auto p-5 max-w-[520px] border-l-4 border-l-error">
        <div className="font-mono text-sm mb-1">Lookup failed</div>
        <p className="text-sm text-on-surface-variant">{lookupError}</p>
      </Panel>
    )
  }
  if (!liveReport) return null
  const r = liveReport
  const h = r.housing
  const ok = r.sources.filter((s) => s.status === 'ok').length
  const hbu = landModel({
    lotSf: r.parcel.lotSf || LAND.lotSf,
    stories: LAND.stories,
    sfha: r.flood.sfha,
    wetlands: r.wetlands.present,
    mined: r.mining.underground,
  })
  return (
    <Panel heavy className="pointer-events-auto w-full max-w-[520px] max-h-[calc(100vh-120px)] overflow-y-auto custom-scroll p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-tertiary-fixed mb-1">
            Live Pennsylvania underwrite
          </div>
          <h2 className="font-display text-xl font-semibold leading-tight">{r.matchedAddress}</h2>
          <p className="font-mono text-xs text-on-surface-variant mt-1">
            {r.lat.toFixed(5)}° N, {Math.abs(r.lng).toFixed(5)}° W
          </p>
        </div>
        <button className="text-on-surface-variant hover:text-on-surface" onClick={() => setLiveReport(null)}>
          <Icon name="close" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        <Chip tone="live">{ok} live layers</Chip>
        {r.flood.sfha ? <Chip tone="blue">SFHA {r.flood.zone}</Chip> : <Chip tone="green">Not SFHA</Chip>}
        {r.usgs?.nlcdClass ? <Chip>{r.usgs.nlcdClass}</Chip> : null}
        {r.femaMsc?.penetrationSfha != null && r.flood.sfha ? <Chip>SFHA take-up {r.femaMsc.penetrationSfha.toFixed(0)}%</Chip> : null}
        {h?.qct2026 ? <Chip tone="blue">QCT 2026</Chip> : null}
        {h?.dda2026 ? <Chip tone="blue">DDA 2026</Chip> : null}
        {h?.opportunityZone ? <Chip tone="green">Opportunity Zone</Chip> : null}
        {h?.laiHtPct != null && h.laiHtPct >= 45 ? <Chip>H+T {h.laiHtPct.toFixed(0)}%</Chip> : null}
        {r.wetlands.present ? <Chip>Wetland</Chip> : null}
        {r.mining.underground ? <Chip>Mined</Chip> : null}
      </div>
      <button
        onClick={() => {
          const site = siteFromReport(r)
          addCustomSite(site)
          void nav({ to: '/diligence' })
        }}
        className="w-full min-h-11 mb-4 bg-secondary-container text-on-secondary-container font-mono text-xs rounded-lg"
      >
        Add to DD & Risk
      </button>
      {r.flags.length ? (
        <div className="mb-4 space-y-1">
          {r.flags.map((f) => (
            <div key={f} className="text-xs text-error flex gap-2">
              <Icon name="warning" size={16} /> {f}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-tertiary mb-4">No SFHA, wetland, mine, tank, or well flags at this point.</p>
      )}
      <div className="space-y-4">
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">Parcel</h3>
          <Row label="PIN" value={r.parcel.pin} />
          <Row label="Lot area" value={r.parcel.lotSf ? `${r.parcel.lotSf.toLocaleString()} sf (${r.parcel.lotAcres} ac)` : null} />
          <Row label="Source / vintage" value={[r.parcel.source, r.parcel.date].filter(Boolean).join(' · ') || null} />
          <Row label="Owner (Philly DOR)" value={r.parcel.owner} />
        </section>
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">Jurisdiction</h3>
          <Row label="County" value={r.jurisdiction.county} />
          <Row label="Municipality" value={r.jurisdiction.municipality} />
          <Row label="Class" value={r.jurisdiction.class} />
          <Row label="School district" value={r.jurisdiction.schoolDistrict} />
          <Row label="Urban area" value={r.jurisdiction.urban ? 'Yes' : 'No'} />
        </section>
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">Site constraints</h3>
          <Row label="FEMA zone" value={r.flood.zone} />
          <Row label="Zone subtype" value={r.flood.subtype} />
          <Row label="Base flood elev." value={r.flood.bfe} />
          <Row label="Floodway" value={r.flood.floodway ? "Yes" : "No"} />
          <Row label="FIRM panel" value={r.flood.firmPanel ? `${r.flood.firmPanel}${r.flood.firmEffective ? ` · eff ${r.flood.firmEffective}` : ""}` : null} />
          {r.femaMsc?.communityName ? (
            <Row
              label="NFIP community"
              value={`${r.femaMsc.communityName}${r.femaMsc.nfipParticipating === false ? " · not participating" : r.femaMsc.nfipParticipating ? " · participating" : ""}${r.femaMsc.crsClass ? ` · CRS ${r.femaMsc.crsClass}` : ""}`}
            />
          ) : null}
          {r.femaMsc?.penetrationSfha != null ? (
            <Row label="County SFHA take-up" value={`${r.femaMsc.penetrationSfha.toFixed(1)}%${r.femaMsc.contractsSfha != null ? ` · ${r.femaMsc.contractsSfha} policies` : ""}`} />
          ) : null}
          {r.femaMsc?.lomaCase ? <Row label="LOMA" value={r.femaMsc.lomaCase} /> : null}
          {r.femaMsc?.lomrCase ? <Row label="LOMR" value={r.femaMsc.lomrCase} /> : null}
          {r.flood.mscHref ? (
            <a href={r.flood.mscHref} target="_blank" rel="noreferrer" className="text-xs text-secondary hover:underline min-h-11 inline-flex items-center">
              Open FEMA Map Service Center
            </a>
          ) : null}
          <Row label="Soil map unit" value={r.soils.musym} />
          <Row label="Wetland" value={r.wetlands.present ? `${r.wetlands.type ?? r.wetlands.code}` : 'None at point'} />
          <Row label="DEP mined area" value={r.mining.underground ? 'Yes' : 'No'} />
          <Row label="Wells / tanks / oil-gas (150m)" value={`${r.mining.wellsNearby} / ${r.mining.tanksNearby} / ${r.mining.oilGasNearby}`} />
          <Row label="EJ area / MS4 / historic" value={`${r.environment.ejArea ? 'EJ' : '—'} / ${r.environment.ms4 ? 'MS4' : '—'} / ${r.environment.historic ? 'Historic' : '—'}`} />
        </section>
        {r.usgs ? (
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">USGS 3DEP · NLCD · EarthExplorer</h3>
          <Row label="EPQS elevation" value={r.usgs.elevFt != null ? `${r.usgs.elevFt.toFixed(1)} ft (${r.usgs.elevM?.toFixed(1)} m)` : null} />
          <Row label="1 m DEM / lidar" value={r.usgs.lidar1m ? r.usgs.productTitle ?? "Available" : "Not in the pin envelope"} />
          <Row label="NLCD 2021" value={r.usgs.nlcdClass ? `${r.usgs.nlcdClass}${r.usgs.nlcdCode != null ? ` (${r.usgs.nlcdCode})` : ""}` : null} />
          <Row label="HUC12" value={r.usgs.hucName ? `${r.usgs.hucName}${r.usgs.huc12 ? ` · ${r.usgs.huc12}` : ""}` : null} />
          <Row label="NHD flowline" value={r.usgs.streamName} />
          <div className="flex flex-wrap gap-3 mt-1">
            <a href={r.usgs.earthExplorerHref} target="_blank" rel="noreferrer" className="text-xs text-secondary hover:underline min-h-11 inline-flex items-center">
              EarthExplorer at pin
            </a>
            <a href={r.usgs.tnmHref} target="_blank" rel="noreferrer" className="text-xs text-secondary hover:underline min-h-11 inline-flex items-center">
              National Map downloader
            </a>
          </div>
          <p className="text-xs text-on-surface-variant mt-1">EarthExplorer is a bulk-scene catalog (account to download). Elevation, NLCD, and HUC12 above are live.</p>
        </section>
        ) : null}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">Tract risk (FEMA NRI)</h3>
          <Row label="Census tract" value={r.risk.tract} />
          <Row label="Risk rating" value={r.risk.rating} />
          <Row label="Risk score" value={r.risk.score !== null ? r.risk.score.toFixed(1) : null} />
          <Row label="Expected annual loss" value={r.risk.eal !== null ? money(r.risk.eal) : null} />
          <Row label="Building exposure" value={r.risk.buildingValue !== null ? money(r.risk.buildingValue, true) : null} />
          <Row label="Social vulnerability" value={r.risk.sovi} />
          <Row label="Community resilience" value={r.risk.resilience} />
          <Row label="Riverine flood / landslide / wildfire" value={[r.risk.riverineFlood, r.risk.landslide, r.risk.wildfire].filter(Boolean).join(' / ') || null} />
        </section>
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">Modeled residual (from live lot)</h3>
          <Row label="Buildable sf (rule of thumb)" value={hbu.buildable.toLocaleString()} />
          <Row label="GDV @ $420/sf" value={money(hbu.gdv)} />
          <Row label="Hard cost @ $265/sf" value={money(hbu.hardCost)} />
          <Row label="Residual land value" value={money(hbu.residual)} />
          <p className="text-xs text-on-surface-variant mt-1">
            Residual is haircut 15% in SFHA, 10% with wetlands, 30% on mined ground. Not a full HBU study.
          </p>
        </section>
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">County market (data.pa.gov)</h3>
          <Row label="Median HH income" value={r.market.medianHouseholdIncome ? money(r.market.medianHouseholdIncome) : null} />
          <Row label="Per capita income" value={r.market.perCapitaIncome ? money(r.market.perCapitaIncome) : null} />
          <Row label="Poverty rate" value={r.market.povertyRate !== null ? pct(r.market.povertyRate) : null} />
          <Row label="County population" value={r.market.countyPopulation?.toLocaleString()} />
          <Row label="Vintage" value={r.market.year} />
        </section>
        {r.macro ? (
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">FRED / PMMS / SOFR</h3>
          <Row
            label="30-year mortgage"
            value={
              r.macro.mortgage30 != null
                ? `${r.macro.mortgage30.toFixed(2)}% · ${r.macro.mortgage30Source === "fred" ? "FRED" : "Freddie PMMS"}${r.macro.mortgage30Date ? ` · ${r.macro.mortgage30Date}` : ""}`
                : null
            }
          />
          <Row label="15-year / 5/1 ARM" value={[r.macro.mortgage15 != null ? `${r.macro.mortgage15.toFixed(2)}% 15-yr` : null, r.macro.mortgage5 != null ? `${r.macro.mortgage5.toFixed(2)}% ARM` : null].filter(Boolean).join(" · ") || null} />
          <Row label="Prime / SOFR" value={[r.macro.prime != null ? `${r.macro.prime.toFixed(2)}% prime` : null, r.macro.sofr != null ? `${r.macro.sofr.toFixed(2)}% SOFR` : null].filter(Boolean).join(" · ") || null} />
          <Row
            label="Housing starts (SAAR)"
            value={r.macro.housingStarts != null ? `${r.macro.housingStarts.toLocaleString()}k · ${r.macro.housingStartsDate}` : "FRED HOUST not in this session"}
          />
          <Row
            label="Permits / MH shipments"
            value={[
              r.macro.permits != null ? `Permits ${r.macro.permits.toLocaleString()}k` : null,
              r.macro.mhShipments != null ? `MH ${r.macro.mhShipments.toFixed(1)}k` : null,
            ].filter(Boolean).join(" · ") || null}
          />
          <Row
            label="Months' supply new homes"
            value={r.macro.monthsSupply != null ? `${r.macro.monthsSupply.toFixed(1)} · ${r.macro.monthsSupplyDate}` : null}
          />
          <Row
            label="PA / York unemployment"
            value={[
              r.macro.paUnemployment != null ? `${r.macro.paUnemployment.toFixed(1)}% PA` : null,
              r.macro.yorkUnemployment != null ? `${r.macro.yorkUnemployment.toFixed(1)}% York-Hanover` : null,
            ].filter(Boolean).join(" · ") || null}
          />
          <Row
            label="York days on market"
            value={r.macro.yorkDom != null ? `${r.macro.yorkDom.toFixed(0)} days · ${r.macro.yorkDomDate}` : null}
          />
          <p className="text-xs text-on-surface-variant mt-1">
            FRED is canonical. If the CSV is blocked, the 30-year falls back to Freddie Mac PMMS (the same survey).
          </p>
        </section>
        ) : null}
        {h ? (
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">HUD GIS · FHFA</h3>
          <Row label="Census tract" value={h.tract} />
          <Row label="2026 QCT (LIHTC +30% basis)" value={h.qct2026 ? h.qctName ?? "Yes" : "No"} />
          <Row
            label="2026 DDA"
            value={h.dda2026 ? [h.ddaType, h.ddaName].filter(Boolean).join(" · ") : "No"}
          />
          <Row label="Opportunity Zone" value={h.opportunityZone ? (h.ozRural ? "Yes (rural)" : "Yes") : "No"} />
          <Row
            label="FHA IIF (this tract)"
            value={
              h.fhaIifCount != null
                ? `${h.fhaIifCount.toLocaleString()} loans · UPB ${h.fhaUpbSum != null ? money(h.fhaUpbSum, true) : "—"}`
                : null
            }
          />
          <Row
            label="Housing Choice Vouchers"
            value={
              h.hcvCount != null
                ? `${h.hcvCount.toLocaleString()}${h.hcvPct != null ? ` · ${h.hcvPct.toFixed(1)}% of units` : ""}`
                : null
            }
          />
          <Row
            label="LAI housing / transport / H+T"
            value={
              h.laiHtPct != null
                ? `${h.laiHousingPct?.toFixed(1)}% / ${h.laiTransportPct?.toFixed(1)}% / ${h.laiHtPct.toFixed(1)}%`
                : null
            }
          />
          <Row
            label="LAI tract vs AMI"
            value={
              h.laiMedianIncome != null
                ? `${money(h.laiMedianIncome)} vs AMI ${h.laiAmi != null ? money(h.laiAmi) : "—"}`
                : null
            }
          />
          <Row
            label="Renters / commute"
            value={
              h.laiRenterPct != null
                ? `${h.laiRenterPct.toFixed(0)}% renter${h.laiCommute != null ? ` · ${h.laiCommute.toFixed(0)} min` : ""}`
                : null
            }
          />
          <Row
            label="FHFA HPI"
            value={
              h.fhfa.index != null
                ? `${h.fhfa.metro} ${h.fhfa.period} idx ${h.fhfa.index.toFixed(1)}${
                    h.fhfa.yoy != null ? ` · YoY ${h.fhfa.yoy.toFixed(1)}%` : ""
                  }${h.fhfa.fiveYear != null ? ` · 5yr ${h.fhfa.fiveYear.toFixed(1)}%` : ""}`
                : null
            }
          />
          {h.lihtcNearby.length ? (
            <div className="mt-2">
              <div className="text-xs text-on-surface-variant mb-1">LIHTC within ~2 miles</div>
              {h.lihtcNearby.slice(0, 4).map((p) => (
                <p key={`${p.name}-${p.address}`} className="text-xs font-mono leading-5">
                  {p.name} · {p.units ?? "—"} u{p.liUnits != null ? ` (${p.liUnits} LI)` : ""} · {p.yearPis ?? "—"} · {p.city ?? p.address}
                </p>
              ))}
            </div>
          ) : null}
          {h.hudMfNearby.length ? (
            <div className="mt-2">
              <div className="text-xs text-on-surface-variant mb-1">HUD-insured multifamily within ~2 miles</div>
              {h.hudMfNearby.slice(0, 4).map((p) => (
                <p key={`${p.name}-${p.address}`} className="text-xs font-mono leading-5">
                  {p.name} · {p.units ?? "—"} u{p.assisted != null ? ` / ${p.assisted} assisted` : ""}
                  {p.sec8 ? " · Sec. 8" : ""}
                  {p.insured ? " · FHA insured" : ""}
                </p>
              ))}
            </div>
          ) : null}
          <p className="text-xs text-on-surface-variant mt-2 leading-4">
            QCT / DDA / OZ / LIHTC / FHA IIF / LAI are live HUD GIS layers. FHFA HPI is the all-transactions metro series. The{" "}
            <a href="https://www.fhfa.gov/data/pudb" target="_blank" rel="noreferrer" className="text-secondary hover:underline">
              FHFA Public Use Database
            </a>{" "}
            is an annual GSE loan tape (tract-level, ~100 MB) — not queried live.
          </p>
        </section>
        ) : null}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">Sources</h3>
          <ul className="space-y-1">
            {r.sources.map((s) => (
              <li key={s.id} className="text-xs font-mono flex justify-between gap-2 min-h-11 items-center">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`truncate hover:underline ${s.status === "error" ? "text-error" : s.status === "ok" ? "text-tertiary" : "text-on-surface-variant"}`}
                >
                  {s.status === "ok" ? "●" : s.status === "error" ? "×" : "○"} {s.label}
                </a>
                <span className="text-on-surface-variant truncate">{s.note}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-on-surface-variant mt-3 leading-4">
            Address match uses the{" "}
            <a href="https://geocoding.geo.census.gov/geocoder/" target="_blank" rel="noreferrer" className="text-secondary hover:underline">
              Census Bureau locator
            </a>{" "}
            so PASDA point queries can run. Parcel attributes statewide are PIN + geometry; assessed value is not in the PASDA parcel layer. Philly DOR fields appear only inside Philadelphia.
          </p>
        </section>
      </div>
    </Panel>
  )
}
