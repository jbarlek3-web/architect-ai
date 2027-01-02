import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ASSETS } from "@/app/data";
import { pathForView, useAppState, viewForAsset } from "@/app/state";
import type { ViewId } from "@/app/types";
import { Icon } from "./ui";
import { Overlays } from "./Overlays";

const TOP: Array<{ to: string; label: string; id: ViewId }> = [
  { to: "/", label: "Explorer", id: "home" },
  { to: "/map", label: "PA Map", id: "map" },
  { to: "/feasibility", label: "Feasibility", id: "feasibility" },
  { to: "/diligence", label: "Diligence", id: "diligence" },
  { to: "/operations", label: "Operations", id: "operations" },
];

const SIDE: Array<{ to: string; label: string; icon: string; id: ViewId }> = [
  { to: "/map", label: "PA 3D Map", icon: "map", id: "map" },
  { to: "/diligence", label: "DD & Risk", icon: "clipboard-check", id: "diligence" },
  { to: "/concierge", label: "Concierge", icon: "bot", id: "concierge" },
  { to: "/residential", label: "Residential", icon: "home", id: "residential" },
  { to: "/multifamily", label: "Multifamily", icon: "building", id: "multifamily" },
  { to: "/feasibility", label: "Land", icon: "mountain", id: "feasibility" },
  { to: "/operations", label: "Operations", icon: "dashboard", id: "operations" },
];

function isActive(pathname: string, id: ViewId): boolean {
  if (id === "home") return pathname === "/" || pathname === "/explore";
  if (id === "map") return pathname.startsWith("/map");
  if (id === "feasibility") return pathname.startsWith("/feasibility");
  if (id === "diligence") return pathname.startsWith("/diligence");
  return pathname.startsWith(`/${id}`);
}

export function Shell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nav = useNavigate();
  const { overlay, setOverlay, selectedId, notifications, bumpAnalysis, explorerMode, mapFocus } = useAppState();
  const [mobileNav, setMobileNav] = useState(false);
  const unread = notifications.filter((n) => n.unread).length;
  const hideSidebar = pathname === "/operations";
  const onMap = pathname.startsWith("/map");
  const coordLat = mapFocus?.lat ?? (selectedId ? ASSETS[selectedId].lat : 39.9546);
  const coordLng = mapFocus?.lng ?? (selectedId ? ASSETS[selectedId].lng : -76.751);

  function startAnalysis() {
    bumpAnalysis();
    if (selectedId) {
      void nav({ to: pathForView(viewForAsset(selectedId)) });
      return;
    }
    if (pathname.startsWith("/residential") || pathname.startsWith("/multifamily")) {
      setOverlay("underwriting");
      return;
    }
    if (pathname.startsWith("/feasibility") || pathname.startsWith("/diligence")) {
      void nav({ to: "/diligence" });
      return;
    }
    void nav({ to: "/feasibility" });
  }

  return (
    <div className="h-dvh w-full relative text-on-surface flex-1 min-h-0">
      <header className="no-print glass-nav fixed top-0 inset-x-0 z-50 h-16 flex items-center justify-between px-4 md:px-10 border-b">
        <div className="flex items-center gap-6 md:gap-8 min-w-0">
          <button className="md:hidden text-on-surface-variant p-2 min-h-11 min-w-11" onClick={() => setMobileNav((v) => !v)}>
            <Icon name="menu" />
          </button>
          <Link to="/" className="flex items-center gap-3 min-w-0" aria-label="Architect AI home">
            <img src="/logo-mark.svg" alt="" className="h-9 w-9 md:h-11 md:w-11 rounded-lg border border-hairline object-cover shrink-0" />
            <span className="leading-none">
              <span className="font-display text-lg md:text-2xl font-bold tracking-tight text-on-surface whitespace-nowrap">
                ARCHITECT <span className="text-secondary-container">AI</span>
              </span>
              <span className="hidden xl:block mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-on-surface-variant">
                Institutional Real Estate Intelligence
              </span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 pt-1">
            {TOP.map((item) => {
              const active = isActive(pathname, item.id);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm pb-1 border-b-2 transition-colors ${
                    active
                      ? "text-secondary border-tertiary font-semibold"
                      : "text-on-surface-variant border-transparent hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-1 md:gap-3">
          <button
            className="hidden lg:flex items-center gap-2 glass-panel rounded-full px-3 py-2 text-sm text-on-surface-variant w-60 min-h-11"
            onClick={() => setOverlay("search")}
          >
            <Icon name="search" size={18} />
            Search parcels, zoning...
          </button>
          <button
            className="relative p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-on-surface/5 min-h-11 min-w-11"
            onClick={() => setOverlay(overlay === "notifications" ? "none" : "notifications")}
          >
            <Icon name="notifications" />
            {unread > 0 ? <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary-container" /> : null}
          </button>
          <button
            className="p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-on-surface/5 min-h-11 min-w-11"
            onClick={() => setOverlay(overlay === "settings" ? "none" : "settings")}
          >
            <Icon name="settings" />
          </button>
          <div className="hidden sm:block w-8 h-8 rounded-full overflow-hidden border border-hairline ml-1 bg-surface-container-highest shrink-0">
            <div className="w-full h-full bg-linear-to-br from-secondary-container to-surface-container-highest" />
          </div>
        </div>
      </header>

      {!hideSidebar ? (
        <aside
          className={`no-print glass-nav fixed left-0 top-16 z-40 h-[calc(100%-64px)] w-64 rounded-r-xl border-r flex-col py-5 ${
            mobileNav ? "flex" : "hidden md:flex"
          }`}
        >
          <div className="px-6 pb-4 border-b border-hairline flex items-center gap-3">
            <img src="/logo-mark.svg" alt="" className="w-11 h-11 rounded-lg border border-hairline object-cover" />
            <div>
              <div className="text-sm font-semibold">AI Concierge</div>
              <div className="text-xs text-secondary">Ready to analyze</div>
            </div>
          </div>
          <nav className="flex-1 flex flex-col gap-1 px-2 pt-4">
            {SIDE.map((item) => {
              const active = isActive(pathname, item.id);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileNav(false)}
                  className={`mx-2 p-3 flex items-center gap-3 rounded-lg text-sm transition-colors min-h-11 ${
                    active
                      ? "bg-secondary-container text-on-secondary-container"
                      : "text-on-surface-variant hover:bg-surface-container-highest/50"
                  }`}
                >
                  <Icon name={item.icon} />
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={() => {
                setMobileNav(false);
                setOverlay("library");
              }}
              className={`mx-2 p-3 flex items-center gap-3 rounded-lg text-sm transition-colors min-h-11 ${
                overlay === "library"
                  ? "bg-secondary-container text-on-secondary-container"
                  : "text-on-surface-variant hover:bg-surface-container-highest/50"
              }`}
            >
              <Icon name="library" />
              Zoning library
            </button>
          </nav>
          <div className="px-4 mt-auto">
            <button
              onClick={startAnalysis}
              className="w-full bg-tertiary text-[#201503] font-mono text-xs font-semibold py-3 rounded-lg hover:bg-tertiary-fixed flex items-center justify-center gap-2 min-h-11"
            >
              <Icon name="analytics" size={18} />
              Start Analysis
            </button>
          </div>
        </aside>
      ) : null}

      <div className={`h-full pt-16 ${hideSidebar ? "" : "md:pl-64"}`}>
        <Outlet />
      </div>

      {!onMap && !pathname.startsWith("/diligence") && !pathname.startsWith("/operations") ? (
        <footer className="no-print hidden lg:flex flex-col items-start gap-1 fixed bottom-6 left-4 md:left-72 z-20 glass-panel rounded-lg px-4 py-3 pointer-events-none">
          <div className="font-mono text-xs uppercase tracking-widest text-secondary font-semibold">
            © 2026 Architect AI
          </div>
          <div className="font-mono text-xs text-on-surface-variant">Lat: {coordLat.toFixed(4)}° N</div>
          <div className="font-mono text-xs text-on-surface-variant">Long: {Math.abs(coordLng).toFixed(4)}° W</div>
          <div className="font-mono text-xs text-on-surface-variant flex items-center gap-2 pt-1 mt-1 border-t border-hairline w-full">
            <span className="w-2 h-2 rounded-full bg-secondary-container" />
            Mode: {explorerMode === "fast" ? "Fast Explorer" : "Precision"}
          </div>
        </footer>
      ) : null}
      <Overlays />
    </div>
  );
}
