import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { LAND, MULTIFAMILY, RESIDENTIAL } from '@/app/data'
import { landModel, money, multifamilyModel, pct, residentialModel } from '@/app/lib'
import { useAppState } from '@/app/state'
import { Chip, GhostButton, Icon, Panel, PrimaryButton } from './ui'

export function LandPanel() {
  const { analysisTick, liveReport } = useAppState()
  const nav = useNavigate()
  const lotSf = liveReport?.parcel.lotSf || LAND.lotSf
  const model = useMemo(
    () =>
      landModel({
        lotSf,
        stories: LAND.stories,
        sfha: liveReport?.flood.sfha,
        wetlands: liveReport?.wetlands.present,
        mined: liveReport?.mining.underground,
      }),
    [analysisTick, lotSf, liveReport],
  )
  return (
    <div className="pointer-events-none absolute inset-0 z-20 p-4 md:p-10 grid grid-cols-12 gap-6 items-start overflow-y-auto custom-scroll">
      <div className="pointer-events-auto col-span-12 lg:col-span-4 flex flex-col gap-4">
        <Panel className="p-5 ">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-semibold flex items-center gap-2">
              <Icon name="pin" className="text-secondary-container" />
              Parcel Intelligence
            </h2>
            <Chip tone="live">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse" /> LIVE
            </Chip>
          </div>
          <div className="font-mono text-xs uppercase tracking-wider text-on-surface-variant">Address</div>
          <div className="font-mono text-lg mb-4">{liveReport?.matchedAddress ?? '1205 N. Central Ave'}</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-container-lowest/50 p-3 rounded-lg border border-hairline">
              <div className="text-xs text-on-surface-variant mb-1">Lot Dimensions</div>
              <div className="font-mono">
                {liveReport?.parcel.lotSf
                  ? `${liveReport.parcel.lotSf.toLocaleString()} sf`
                  : `${LAND.lotW}′ × ${LAND.lotD}′`}
              </div>
              <div className="text-xs text-on-surface-variant mt-1">
                {liveReport?.parcel.pin ? `PIN ${liveReport.parcel.pin}` : `${LAND.lotSf.toLocaleString()} sq ft`}
              </div>
            </div>
            <div className="bg-surface-container-lowest/50 p-3 rounded-lg border border-hairline">
              <div className="text-xs text-on-surface-variant mb-1">Zoning</div>
              <div className="font-mono text-secondary-container">{LAND.zoningName.startsWith('Multi') ? 'R-3' : LAND.zoningName}</div>
              <div className="text-xs text-on-surface-variant mt-1 truncate">{LAND.zoningName}</div>
            </div>
          </div>
          <div className="mt-5 font-mono text-xs uppercase tracking-wider text-on-surface-variant">Development Constraints</div>
          <div className="mt-2 flex justify-between bg-surface-container-lowest/50 p-2 rounded border border-hairline text-sm">
            <span>Setbacks</span>
            <span className="font-mono text-on-surface-variant">
              {LAND.setbacks.f}′ F | {LAND.setbacks.r}′ R | {LAND.setbacks.s}′ S
            </span>
          </div>
          <div className="mt-2 flex justify-between bg-surface-container-lowest/50 p-2 rounded border border-hairline text-sm">
            <span>Max Height</span>
            <span className="font-mono text-on-surface-variant">{LAND.maxHeight}′ ({LAND.stories} Stories)</span>
          </div>
        </Panel>
        <Panel className="p-4 border-l-4 border-l-error">
          <div className="flex items-start gap-3">
            <Icon name="warning" className="text-error" />
            <div>
              <div className="font-mono text-sm mb-1">Identified Constraints</div>
              <div className="text-sm text-on-surface-variant">{LAND.constraint}</div>
            </div>
          </div>
        </Panel>
      </div>
      <div className="pointer-events-auto col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col gap-4">
        <Panel className="p-5">
          <h2 className="font-display text-xl font-semibold flex items-center gap-2 mb-5 pb-4 border-b border-hairline">
            <Icon name="compass" className="text-secondary-container" />
            HBU Analysis
          </h2>
          <div className="p-4 bg-tertiary-container/30 border border-tertiary-fixed/30 rounded-lg flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-full bg-tertiary-fixed/20 flex items-center justify-center text-tertiary-fixed">
              <Icon name="check" size={28} />
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-tertiary-fixed mb-1">Preliminary Feasibility</div>
              <div className="font-mono text-xl">{LAND.verdict}</div>
            </div>
          </div>
          <div className="font-mono text-xs uppercase tracking-wider text-on-surface-variant">Recommended Use</div>
          <div className="font-mono text-lg mb-4">{LAND.hbu}</div>
          <div className="font-mono text-xs uppercase tracking-wider text-on-surface-variant">Potential Buildability</div>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="font-display text-5xl font-bold">{model.buildable.toLocaleString()}</span>
            <span className="font-mono text-xs text-on-surface-variant">total sq ft</span>
          </div>
          <PrimaryButton onClick={() => nav({ to: '/diligence' })}>
            <Icon name="play" size={18} /> Run Full Feasibility
          </PrimaryButton>
          <GhostButton className="mt-3" onClick={() => window.print()}>
            <Icon name="pdf" size={18} /> Export PDF
          </GhostButton>
        </Panel>
      </div>
    </div>
  )
}

export function ResidentialPanel() {
  const nav = useNavigate()
  const { setOverlay } = useAppState()
  const [arv, setArv] = useState(RESIDENTIAL.arv)
  const [materials, setMaterials] = useState(RESIDENTIAL.materials)
  const [labor, setLabor] = useState(RESIDENTIAL.labor)
  const m = residentialModel({ arv, materials, labor })
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-start md:items-center justify-end p-4 md:p-10 overflow-y-auto custom-scroll">
      <Panel heavy className="pointer-events-auto w-full max-w-[480px] p-6 animate-fade-up">
        <div className="flex justify-between items-start mb-5 pb-4 border-b border-hairline">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Chip tone="green">Zoning: R1</Chip>
              <Chip>SFR</Chip>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight">1428 Elm Street</h2>
            <p className="font-mono text-xs text-on-surface-variant mt-1 flex items-center gap-1">
              <Icon name="pin" size={14} /> Northwest District, Block 4A
            </p>
          </div>
          <button className="text-on-surface-variant hover:text-primary" onClick={() => nav({ to: '/explore' })}>
            <Icon name="close" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-surface-container-low/50 border border-hairline rounded-lg p-3">
            <p className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1">Est. ARV</p>
            <p className="font-display text-2xl text-secondary">{money(arv)}</p>
          </div>
          <div className="bg-surface-container-low/50 border border-hairline rounded-lg p-3">
            <p className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1">Calculated MAO</p>
            <p className="font-display text-2xl">{money(m.mao)}</p>
          </div>
        </div>
        <div className="space-y-3 mb-4">
          <label className="block text-xs text-on-surface-variant">
            ARV {money(arv)}
            <input className="w-full mt-1" type="range" min={650000} max={980000} step={5000} value={arv} onChange={(e) => setArv(Number(e.target.value))} />
          </label>
          <label className="block text-xs text-on-surface-variant">
            Materials {money(materials)}
            <input className="w-full mt-1" type="range" min={20000} max={90000} step={1000} value={materials} onChange={(e) => setMaterials(Number(e.target.value))} />
          </label>
          <label className="block text-xs text-on-surface-variant">
            Labor {money(labor)}
            <input className="w-full mt-1" type="range" min={30000} max={120000} step={1000} value={labor} onChange={(e) => setLabor(Number(e.target.value))} />
          </label>
        </div>
        <div className="bg-surface-container-low/30 border border-hairline rounded-lg p-4 mb-3">
          <h4 className="font-mono text-sm mb-3 flex items-center gap-2">
            <Icon name="activity" size={16} className="text-secondary" /> Investor Margins
          </h4>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-on-surface-variant">Projected ROI</span>
            <span className="font-mono text-tertiary">{pct(m.roi)}</span>
          </div>
          <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden mb-3">
            <div className="bg-tertiary h-full" style={{ width: `${Math.min(100, m.roi * 4)}%` }} />
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-on-surface-variant">Cash-on-Cash</span>
            <span className="font-mono">{pct(m.coc)}</span>
          </div>
        </div>
        <div className="bg-surface-container-low/30 border border-hairline rounded-lg p-4 mb-3">
          <h4 className="font-mono text-sm mb-3 flex items-center gap-2">
            <Icon name="wrench" size={16} className="text-secondary" /> Renovation Assumptions
          </h4>
          <div className="flex justify-between text-sm"><span className="text-on-surface-variant">Materials</span><span className="font-mono">{money(materials)}</span></div>
          <div className="flex justify-between text-sm mt-1"><span className="text-on-surface-variant">Labor</span><span className="font-mono">{money(labor)}</span></div>
          <div className="flex justify-between text-sm mt-2 pt-2 border-t border-hairline">
            <span className="text-on-surface-variant">Est. Timeline</span>
            <span className="font-mono">{m.weeks} Weeks</span>
          </div>
        </div>
        <div className="bg-surface-container-low/30 border border-hairline rounded-lg p-4 mb-4">
          <h4 className="font-mono text-sm mb-3 flex items-center gap-2">
            <Icon name="landmark" size={16} className="text-secondary" /> Comparable Sales
          </h4>
          {RESIDENTIAL.comps.map((c) => (
            <div key={c.address} className="flex justify-between items-center mb-3 last:mb-0">
              <div>
                <p className="font-mono text-sm">{c.address}</p>
                <p className="font-mono text-xs text-on-surface-variant">{c.distance} • {c.beds}</p>
              </div>
              <div className="text-right">
                <p className="font-mono">{money(c.price, true)}</p>
                <p className={`font-mono text-xs ${c.status === 'Sold' ? 'text-tertiary' : 'text-secondary'}`}>
                  {c.status}{c.daysAgo ? ` (${c.daysAgo}d ago)` : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
        <PrimaryButton onClick={() => setOverlay('underwriting')}>
          <Icon name="calculator" size={18} /> Run Full Underwriting
        </PrimaryButton>
      </Panel>
    </div>
  )
}

export function MultifamilyPanel() {
  const { setOverlay } = useAppState()
  const [rents, setRents] = useState(MULTIFAMILY.units.map((u) => u.proformaRent))
  const [hold, setHold] = useState<3 | 5>(5)
  const units = MULTIFAMILY.units.map((u, i) => ({ ...u, proformaRent: rents[i] }))
  const m = multifamilyModel({
    acquisition: MULTIFAMILY.acquisition,
    units,
    vacancy: MULTIFAMILY.vacancy,
    opex: MULTIFAMILY.opex,
    holdYears: hold,
  })
  const opexMax = Math.max(...MULTIFAMILY.opex.map((o) => o.amount))
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-start justify-end p-4 md:p-10 overflow-y-auto custom-scroll">
      <Panel className="pointer-events-auto w-full max-w-[480px] overflow-hidden flex flex-col animate-fade-up">
        <div className="p-6 border-b border-hairline bg-surface-container-lowest/50">
          <div className="flex items-center gap-2 mb-1">
            <Chip tone="blue">Fourplex</Chip>
            <Chip>Zoning: R3</Chip>
          </div>
          <h2 className="font-display text-2xl font-bold">2844 Highland Ave</h2>
          <p className="text-sm text-on-surface-variant flex items-center gap-1 mt-1">
            <Icon name="pin" size={16} /> Small Multifamily District, Sector 4
          </p>
        </div>
        <div className="p-6 space-y-7 overflow-y-auto custom-scroll max-h-[calc(100vh-220px)]">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-surface-container-lowest/70 rounded-lg p-3 border border-hairline">
              <p className="font-mono text-xs uppercase text-on-surface-variant mb-1">Acquisition</p>
              <p className="font-display text-lg font-bold">{money(MULTIFAMILY.acquisition, true)}</p>
            </div>
            <div className="bg-surface-container-lowest/70 rounded-lg p-3 border border-hairline">
              <p className="font-mono text-xs uppercase text-on-surface-variant mb-1">Annual NOI</p>
              <p className="font-display text-lg font-bold text-tertiary-fixed">{money(m.noi, true)}</p>
            </div>
            <div className="bg-surface-container-lowest/70 rounded-lg p-3 border border-secondary-container/30">
              <p className="font-mono text-xs uppercase text-secondary mb-1">Entry Cap</p>
              <p className="font-display text-lg font-bold">{pct(m.cap, 2)}</p>
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider border-b border-hairline pb-2 mb-3 flex justify-between">
              <span>Rent Analysis</span>
              <span className="text-secondary">4 Units</span>
            </h3>
            {units.map((u, i) => (
              <div key={u.label} className="mb-3">
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> {u.count}x {u.label}
                  </span>
                  <span>
                    {money(u.currentRent)} → <span className="text-tertiary-fixed">{money(u.proformaRent)}</span>
                    <span className="ml-2">{pct(((u.proformaRent - u.currentRent) / u.currentRent) * 100, 0)}</span>
                  </span>
                </div>
                <input
                  className="w-full"
                  type="range"
                  min={u.currentRent}
                  max={u.currentRent + 900}
                  step={25}
                  value={rents[i]}
                  onChange={(e) =>
                    setRents((prev) => prev.map((v, idx) => (idx === i ? Number(e.target.value) : v)))
                  }
                />
              </div>
            ))}
            <div className="bg-surface-container-lowest/50 text-xs italic text-on-surface-variant px-2 py-2">
              Vacancy Assump. <span className="float-right text-error not-italic">5.0% stabilized</span>
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider border-b border-hairline pb-2 mb-3 flex justify-between">
              <span>Operating Expenses</span>
              <span className="text-on-surface-variant">{pct(m.opexRatio, 0)} Ratio</span>
            </h3>
            {MULTIFAMILY.opex.map((line) => (
              <div key={line.label} className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-on-surface-variant">{line.label}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary/70" style={{ width: `${(line.amount / opexMax) * 100}%` }} />
                  </div>
                  <span className="w-14 text-right">{money(line.amount)}</span>
                </div>
              </div>
            ))}
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider border-b border-hairline pb-2 mb-3">Cash-Flow Projections</h3>
            <div className="grid grid-cols-2 gap-3">
              {([3, 5] as const).map((y) => {
                const alt = multifamilyModel({
                  acquisition: MULTIFAMILY.acquisition,
                  units,
                  vacancy: MULTIFAMILY.vacancy,
                  opex: MULTIFAMILY.opex,
                  holdYears: y,
                })
                const active = hold === y
                return (
                  <button
                    key={y}
                    onClick={() => setHold(y)}
                    className={`text-left rounded p-3 border ${
                      active
                        ? 'border-secondary-container/50 bg-secondary-container/10'
                        : 'border-hairline bg-surface-container-lowest/50 hover:bg-black/40'
                    }`}
                  >
                    <p className={`font-mono text-xs mb-2 ${active ? 'text-secondary' : 'text-on-surface-variant'}`}>
                      {y}-Year Hold{y === 5 ? ' (Optimum)' : ''}
                    </p>
                    <p className="font-display">IRR: {pct(alt.irr)}</p>
                    <p className="font-mono text-xs text-on-surface-variant mt-1">Exit Cap: {pct(alt.exitCap, 2)}</p>
                  </button>
                )
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <GhostButton onClick={() => setOverlay('termsheet')}>Export Model</GhostButton>
            <PrimaryButton onClick={() => setOverlay('termsheet')}>Generate Term Sheet</PrimaryButton>
          </div>
        </div>
      </Panel>
    </div>
  )
}
