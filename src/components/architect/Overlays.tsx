import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ASSET_LIST, LAND, MULTIFAMILY, RESIDENTIAL } from "@/app/data";
import { landModel, money, multifamilyModel, pct, residentialModel } from "@/app/lib";
import { BUY_BOXES, COUNTY_OFFICES, GLAMPING_COMPS, KNOWLEDGE_DEALS, MANUS_SKILLS, searchLibrary } from "@/app/knowledge";
import { sourcesByIds } from "@/app/grounding";
import { looksLikePaAddress, usePaLookup } from "@/app/pa";
import { pathForView, useAppState, viewForAsset } from "@/app/state";
import { SourceList } from "./Citations";
import { GhostButton, Icon, Modal, PrimaryButton } from "./ui";

const FEAS_STEPS = [
  "Reading zoning overlay and height envelope",
  "Solving setbacks against the west easement",
  "Testing highest-and-best-use programs",
  "Building residual land value",
];

export function Overlays() {
  const { overlay, setOverlay, explorerMode, setExplorerMode, units, setUnits, gis, setGis, notifications, markRead, lookupBusy, setMapFocus } =
    useAppState();
  const nav = useNavigate();
  const lookup = usePaLookup();
  const [query, setQuery] = useState("");
  const [step, setStep] = useState(0);
  const [libTab, setLibTab] = useState<"search" | "planning" | "boxes" | "pipeline" | "skills">("search");

  useEffect(() => {
    if (overlay === "library") setLibTab("planning");
    if (overlay === "search") setLibTab("search");
  }, [overlay]);

  useEffect(() => {
    if (overlay !== "feasibility" && overlay !== "underwriting") {
      setStep(0);
      return;
    }
    setStep(0);
    const t = window.setInterval(() => {
      setStep((s) => s + 1);
    }, 700);
    return () => window.clearInterval(t);
  }, [overlay]);

  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ASSET_LIST;
    return ASSET_LIST.filter((a) =>
      [a.name, a.address, a.district, a.zoning, a.kind, ...a.tags].join(" ").toLowerCase().includes(q),
    );
  }, [query]);

  const libHits = useMemo(() => searchLibrary(query), [query]);

  if (overlay === "none") return null;

  if (overlay === "search" || overlay === "library") {
    const title = overlay === "library" ? "Zoning & buy-box library" : "Search the district";
    return (
      <Modal title={title} onClose={() => setOverlay("none")} wide>
        <form
          className="mb-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (looksLikePaAddress(query)) void lookup(query);
          }}
        >
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="PIN, municipality, YCPC, DRB, Spartan, or a PA address"
            className="w-full bg-surface-container-lowest/70 border border-hairline rounded-lg px-4 py-3 outline-none focus:border-secondary-container"
          />
          <p className="text-xs text-on-surface-variant mt-2">
            Drive zoning contacts · Notion buy boxes / HBU · Manus skills. York County is not in the municipal CSV — YCPC is the zoning desk.
          </p>
        </form>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(
            [
              ["search", "Search"],
              ["planning", "Planning"],
              ["boxes", "Buy boxes"],
              ["pipeline", "Pipeline"],
              ["skills", "Skills"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setLibTab(id)}
              className={`px-3 py-2 rounded-full text-xs font-mono min-h-11 border ${
                libTab === id
                  ? "bg-secondary-container text-on-secondary-container border-secondary-container"
                  : "border-hairline text-on-surface-variant"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {libTab === "search" ? (
          <div className="space-y-2">
            {overlay === "search"
              ? hits.map((a) => (
                  <button
                    key={a.id}
                    className="w-full text-left p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 flex justify-between min-h-11"
                    onClick={() => {
                      void nav({ to: pathForView(viewForAsset(a.id)) });
                      setOverlay("none");
                    }}
                  >
                    <span>
                      <span className="block font-medium">{a.name}</span>
                      <span className="text-xs text-on-surface-variant">
                        {a.district} · {a.zoning}
                      </span>
                    </span>
                    <span className="font-mono text-xs uppercase text-secondary">{a.kind}</span>
                  </button>
                ))
              : null}
            {libHits.map((h, i) => (
              <button
                key={`${h.kind}-${h.title}-${i}`}
                className="w-full text-left p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 min-h-11"
                onClick={() => {
                  if (h.lat != null && h.lng != null) {
                    setMapFocus({ lat: h.lat, lng: h.lng });
                    void nav({ to: "/map" });
                    setOverlay("none");
                    return;
                  }
                  if (h.href) window.open(h.href, "_blank", "noopener,noreferrer");
                }}
              >
                <div className="flex justify-between gap-2">
                  <span className="font-medium">{h.title}</span>
                  <span className="font-mono text-xs uppercase text-secondary">{h.kind}</span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1">{h.body}</p>
              </button>
            ))}
            {hits.length === 0 && libHits.length === 0 ? (
              <p className="text-sm text-on-surface-variant">No parcels or library rows matched.</p>
            ) : null}
          </div>
        ) : null}

        {libTab === "planning" ? (
          <div className="space-y-2">
            {COUNTY_OFFICES.filter((c) =>
              query.trim() ? c.county.toLowerCase().includes(query.trim().toLowerCase()) : true,
            )
              .slice()
              .sort((a, b) => {
                const pin = ["York", "Lancaster", "Dauphin", "Cumberland", "Adams", "Franklin"];
                const ia = pin.indexOf(a.county);
                const ib = pin.indexOf(b.county);
                if (ia === -1 && ib === -1) return a.county.localeCompare(b.county);
                if (ia === -1) return 1;
                if (ib === -1) return -1;
                return ia - ib;
              })
              .map((c) => (
                <a
                  key={c.county}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10"
                >
                  <div className="font-medium">
                    {c.county} · {c.dept}
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">
                    {c.officer ?? "—"} · {c.phone}
                    {c.email ? ` · ${c.email}` : ""}
                  </p>
                  <p className="text-xs text-on-surface-variant">{c.address}</p>
                </a>
              ))}
          </div>
        ) : null}

        {libTab === "boxes" ? (
          <div className="grid md:grid-cols-3 gap-3">
            {Object.values(BUY_BOXES).map((b) => (
              <div key={b.id} className="rounded-lg border border-hairline p-4 bg-surface-container-lowest/50">
                <h3 className="font-display text-lg mb-1">{b.label}</h3>
                <p className="text-xs text-on-surface-variant mb-3">{b.summary}</p>
                <ul className="text-xs space-y-1 text-on-surface-variant">
                  {b.filters.map((f) => (
                    <li key={f}>· {f}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="md:col-span-3 rounded-lg border border-hairline p-4">
              <h3 className="font-display text-lg mb-2">Newberry / York glamping comps</h3>
              <div className="grid md:grid-cols-2 gap-2">
                {GLAMPING_COMPS.map((g) => (
                  <div key={g.name} className="text-sm">
                    <div className="font-medium">{g.name}</div>
                    <div className="text-xs text-on-surface-variant">
                      {g.place} · {g.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {libTab === "pipeline" ? (
          <div className="space-y-2">
            {KNOWLEDGE_DEALS.map((d) => (
              <button
                key={d.id}
                className="w-full text-left p-4 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 min-h-11"
                onClick={() => {
                  setMapFocus({ lat: d.lat, lng: d.lng });
                  void nav({ to: "/map" });
                  setOverlay("none");
                }}
              >
                <div className="flex justify-between gap-3">
                  <div>
                    <div className="font-display text-lg">{d.name}</div>
                    <div className="text-xs text-on-surface-variant">
                      {d.owner} · {d.acres} ac · {d.municipality}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-tertiary">{d.stage}</div>
                </div>
                <p className="text-sm mt-2">{d.note}</p>
              </button>
            ))}
          </div>
        ) : null}

        {libTab === "skills" ? (
          <div className="grid md:grid-cols-2 gap-2">
            {MANUS_SKILLS.map((s) => (
              <div key={s.id} className="p-3 rounded-lg bg-on-surface/5">
                <div className="font-medium">{s.name}</div>
                <div className="font-mono text-xs text-secondary mt-1">{s.file}</div>
                <p className="text-xs text-on-surface-variant mt-1">{s.use}</p>
              </div>
            ))}
          </div>
        ) : null}

        {overlay === "search" && looksLikePaAddress(query) ? (
          <button
            type="button"
            disabled={lookupBusy}
            onClick={() => void lookup(query)}
            className="mt-4 w-full bg-secondary-container text-on-secondary-container rounded-lg py-3 text-sm disabled:opacity-40 min-h-11"
          >
            {lookupBusy ? "Querying Pennsylvania layers…" : "Underwrite Pennsylvania address"}
          </button>
        ) : null}
      </Modal>
    );
  }

  if (overlay === "settings") {
    return (
      <Modal title="Workspace settings" onClose={() => setOverlay("none")}>
        <div className="space-y-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2">Explorer mode</p>
            <div className="grid grid-cols-2 gap-2">
              {(["fast", "precision"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setExplorerMode(m)}
                  className={`capitalize rounded-lg py-2 border min-h-11 ${
                    explorerMode === m ? "border-secondary-container bg-secondary-container/20" : "border-hairline"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2">Units</p>
            <div className="grid grid-cols-2 gap-2">
              {(["imperial", "metric"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setUnits(m)}
                  className={`capitalize rounded-lg py-2 border min-h-11 ${
                    units === m ? "border-secondary-container bg-secondary-container/20" : "border-hairline"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center justify-between min-h-11">
            <span>GIS overlays</span>
            <input type="checkbox" checked={gis} onChange={(e) => setGis(e.target.checked)} />
          </label>
        </div>
      </Modal>
    );
  }

  if (overlay === "notifications") {
    return (
      <Modal title="Alerts" onClose={() => setOverlay("none")}>
        <div className="space-y-2">
          {notifications.map((n) => (
            <button
              key={n.id}
              className="w-full text-left p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 min-h-11"
              onClick={() => {
                markRead(n.id);
                nav({ to: pathForView(n.href) });
                setOverlay("none");
              }}
            >
              <div className="flex justify-between text-sm">
                <span className="font-medium">{n.title}</span>
                <span className="font-mono text-xs text-on-surface-variant">{n.time}</span>
              </div>
              <p className="text-sm text-on-surface-variant mt-1">{n.body}</p>
              {n.unread ? <span className="mt-2 inline-block w-2 h-2 rounded-full bg-secondary-container" /> : null}
            </button>
          ))}
        </div>
      </Modal>
    );
  }

  if (overlay === "feasibility") {
    const model = landModel({ lotSf: LAND.lotSf, stories: LAND.stories });
    const running = step < FEAS_STEPS.length;
    return (
      <Modal title="Full feasibility" onClose={() => setOverlay("none")} wide>
        {running ? (
          <div className="space-y-3 py-6">
            {FEAS_STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <Icon
                  name={i < step ? "check" : i === step ? "spinner" : "circle"}
                  className={i <= step ? "text-tertiary" : "text-on-surface-variant"}
                />
                <span className={i <= step ? "" : "text-on-surface-variant"}>{s}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-mono text-xs uppercase text-tertiary-fixed mb-2">Verdict</p>
              <h3 className="font-display text-3xl mb-4">Green Light — {LAND.hbu}</h3>
              <p className="text-sm text-on-surface-variant mb-4">
                After the 10′ west easement setback, the lot still supports a 3-unit townhome series inside the 35′ envelope.
              </p>
              <dl className="space-y-2 font-mono text-sm">
                <div className="flex justify-between">
                  <dt>Buildable area</dt>
                  <dd>{model.buildable.toLocaleString()} sf</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Hard cost</dt>
                  <dd>{money(model.hardCost)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Gross development value</dt>
                  <dd>{money(model.gdv)}</dd>
                </div>
                <div className="flex justify-between text-tertiary">
                  <dt>Residual land value</dt>
                  <dd>{money(model.residual)}</dd>
                </div>
              </dl>
            </div>
            <div className="bg-surface-container-lowest/70 rounded-lg p-4 text-sm leading-6">
              <p className="font-mono text-xs uppercase text-on-surface-variant mb-2">Program</p>
              Three 3-story townhomes, 2-car rear lane, shared court. Ground-floor living with stacked bedrooms. Utility corridor held 10′ off the west property line.
              <SourceList sources={sourcesByIds(["central-hbu", "pasda", "ycpc"])} dense />
            </div>
            <GhostButton
              onClick={() => {
                setOverlay("none");
                void nav({ to: "/diligence" });
              }}
            >
              Open Diligence Desk
            </GhostButton>
            <PrimaryButton
              onClick={() => {
                setOverlay("none");
                void nav({ to: "/diligence" });
              }}
            >
              Pin to pipeline
            </PrimaryButton>
          </div>
        )}
      </Modal>
    );
  }

  if (overlay === "underwriting") {
    const res = residentialModel(RESIDENTIAL);
    const mf = multifamilyModel({
      acquisition: MULTIFAMILY.acquisition,
      units: MULTIFAMILY.units,
      vacancy: MULTIFAMILY.vacancy,
      opex: MULTIFAMILY.opex,
      holdYears: 5,
    });
    const running = step < FEAS_STEPS.length;
    return (
      <Modal title="Full underwriting" onClose={() => setOverlay("none")} wide>
        {running ? (
          <div className="space-y-3 py-6">
            {["Pulling comps", "Stabilizing rents", "Stressing vacancy", "Rolling cash-flow"].map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <Icon name={i < step ? "check" : "circle"} className={i <= step ? "text-secondary" : "text-on-surface-variant"} />
                {s}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="bg-surface-container-lowest/70 rounded-lg p-4">
              <h3 className="font-display text-xl mb-3">1428 Elm Street</h3>
              <p>
                MAO {money(res.mao)} · ROI {pct(res.roi)} · {res.weeks} week reno
              </p>
              <SourceList sources={sourcesByIds(["elm-comps"])} dense />
            </div>
            <div className="bg-surface-container-lowest/70 rounded-lg p-4">
              <h3 className="font-display text-xl mb-3">2844 Highland Ave</h3>
              <p>
                NOI {money(mf.noi)} · Cap {pct(mf.cap, 2)} · 5-yr IRR {pct(mf.irr)}
              </p>
              <SourceList sources={sourcesByIds(["highland-tape"])} dense />
            </div>
            <PrimaryButton onClick={() => setOverlay("termsheet")}>Open term sheet</PrimaryButton>
          </div>
        )}
      </Modal>
    );
  }

  if (overlay === "termsheet") {
    const mf = multifamilyModel({
      acquisition: MULTIFAMILY.acquisition,
      units: MULTIFAMILY.units,
      vacancy: MULTIFAMILY.vacancy,
      opex: MULTIFAMILY.opex,
      holdYears: 5,
    });
    return (
      <Modal title="Term sheet — 2844 Highland Ave" onClose={() => setOverlay("none")} wide>
        <div className="font-mono text-sm space-y-2">
          <div className="flex justify-between">
            <span>Purchase price</span>
            <span>{money(MULTIFAMILY.acquisition)}</span>
          </div>
          <div className="flex justify-between">
            <span>Stabilized NOI</span>
            <span>{money(mf.noi)}</span>
          </div>
          <div className="flex justify-between">
            <span>Entry cap</span>
            <span>{pct(mf.cap, 2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Hold</span>
            <span>5 years</span>
          </div>
          <div className="flex justify-between">
            <span>Target IRR</span>
            <span>{pct(mf.irr)}</span>
          </div>
          <div className="flex justify-between">
            <span>Vacancy</span>
            <span>5.0%</span>
          </div>
        </div>
        <p className="text-xs text-on-surface-variant mt-4">
          Non-binding summary for internal IC use. Not an offer to sell securities.
        </p>
        <SourceList sources={sourcesByIds(["highland-tape"])} />
        <div className="mt-5 flex gap-3">
          <GhostButton onClick={() => window.print()}>Print</GhostButton>
          <PrimaryButton onClick={() => setOverlay("none")}>Close</PrimaryButton>
        </div>
      </Modal>
    );
  }

  return null;
}
