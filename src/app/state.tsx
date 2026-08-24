import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { NOTIFICATIONS } from "./data";
import type { DiligenceSite } from "./diligence";
import type { AssetId, MacroTape, NotificationItem, PaReport, ParcelIdentify, ViewId } from "./types";
import { getMacroTape } from "@/lib/desk.functions";

export type Overlay =
  | "none"
  | "search"
  | "library"
  | "settings"
  | "notifications"
  | "feasibility"
  | "underwriting"
  | "termsheet";

type AppState = {
  selectedId: AssetId | null;
  setSelectedId: (id: AssetId | null) => void;
  liveReport: PaReport | null;
  setLiveReport: (report: PaReport | null) => void;
  lookupError: string | null;
  setLookupError: (error: string | null) => void;
  lookupBusy: boolean;
  setLookupBusy: (busy: boolean) => void;
  overlay: Overlay;
  setOverlay: (overlay: Overlay) => void;
  explorerMode: "fast" | "precision";
  setExplorerMode: (mode: "fast" | "precision") => void;
  units: "imperial" | "metric";
  setUnits: (units: "imperial" | "metric") => void;
  gis: boolean;
  setGis: (value: boolean) => void;
  notifications: NotificationItem[];
  markRead: (id: string) => void;
  analysisTick: number;
  bumpAnalysis: () => void;
  mapFocus: { lat: number; lng: number } | null;
  setMapFocus: (focus: { lat: number; lng: number } | null) => void;
  mapHit: ParcelIdentify | null;
  setMapHit: (hit: ParcelIdentify | null) => void;
  customSites: DiligenceSite[];
  addCustomSite: (site: DiligenceSite) => void;
  removeCustomSite: (id: string) => void;
  diligenceId: string | null;
  setDiligenceId: (id: string | null) => void;
  macro: MacroTape | null;
};

const Ctx = createContext<AppState | null>(null);

const DD_KEY = "architect-dd-sites-v1";

function readCustomSites(): DiligenceSite[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(DD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as DiligenceSite[];
    return Array.isArray(parsed) ? parsed.filter((s) => s && typeof s.id === "string" && Array.isArray(s.schemes) && s.schemes.length > 0) : [];
  } catch {
    return [];
  }
}

function writeCustomSites(sites: DiligenceSite[]) {
  try {
    window.localStorage.setItem(DD_KEY, JSON.stringify(sites));
  } catch {
    /* quota */
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [selectedId, setSelectedId] = useState<AssetId | null>(null);
  const [liveReport, setLiveReport] = useState<PaReport | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupBusy, setLookupBusy] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>("none");
  const [explorerMode, setExplorerMode] = useState<"fast" | "precision">("fast");
  const [units, setUnits] = useState<"imperial" | "metric">("imperial");
  const [gis, setGis] = useState(true);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [analysisTick, setAnalysisTick] = useState(0);
  const [mapFocus, setMapFocus] = useState<{ lat: number; lng: number } | null>(null);
  const [mapHit, setMapHit] = useState<ParcelIdentify | null>(null);
  const [customSites, setCustomSites] = useState<DiligenceSite[]>([]);
  const [diligenceId, setDiligenceId] = useState<string | null>(null);
  const [macro, setMacro] = useState<MacroTape | null>(null);

  useEffect(() => {
    setCustomSites(readCustomSites());
  }, []);

  useEffect(() => {
    void getMacroTape().then(setMacro).catch(() => setMacro(null));
  }, []);

  const value = useMemo<AppState>(
    () => ({
      selectedId,
      setSelectedId,
      liveReport,
      setLiveReport,
      lookupError,
      setLookupError,
      lookupBusy,
      setLookupBusy,
      overlay,
      setOverlay,
      explorerMode,
      setExplorerMode,
      units,
      setUnits,
      gis,
      setGis,
      notifications,
      markRead: (id) =>
        setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n))),
      analysisTick,
      bumpAnalysis: () => setAnalysisTick((n) => n + 1),
      mapFocus,
      setMapFocus,
      mapHit,
      setMapHit,
      customSites,
      addCustomSite: (site) => {
        setCustomSites((prev) => {
          const next = [site, ...prev.filter((s) => s.id !== site.id)].slice(0, 24);
          writeCustomSites(next);
          return next;
        });
        setDiligenceId(site.id);
      },
      removeCustomSite: (id) => {
        setCustomSites((prev) => {
          const next = prev.filter((s) => s.id !== id);
          writeCustomSites(next);
          return next;
        });
        setDiligenceId((cur) => (cur === id ? "spartan" : cur));
      },
      diligenceId,
      setDiligenceId,
      macro,
    }),
    [selectedId, liveReport, lookupError, lookupBusy, overlay, explorerMode, units, gis, notifications, analysisTick, mapFocus, mapHit, customSites, diligenceId, macro],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}

export function viewForAsset(id: AssetId): ViewId {
  if (id === "central") return "feasibility";
  if (id === "elm") return "residential";
  return "multifamily";
}

export function pathForView(
  view: ViewId,
): "/" | "/explore" | "/feasibility" | "/residential" | "/multifamily" | "/operations" | "/concierge" | "/map" | "/diligence" {
  if (view === "home") return "/";
  if (view === "explorer") return "/explore";
  if (view === "feasibility") return "/feasibility";
  if (view === "residential") return "/residential";
  if (view === "multifamily") return "/multifamily";
  if (view === "operations") return "/operations";
  if (view === "map") return "/map";
  if (view === "diligence") return "/diligence";
  return "/concierge";
}
