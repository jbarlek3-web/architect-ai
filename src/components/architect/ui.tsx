import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  Activity,
  Bell,
  BookOpen,
  Bot,
  Building2,
  Calculator,
  Circle,
  CircleCheck,
  ClipboardCheck,
  Compass,
  Cpu,
  Droplets,
  ExternalLink,
  FileDown,
  FileText,
  HardHat,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LayoutDashboard,
  Library,
  LineChart,
  Loader2,
  Map,
  MapPin,
  Menu,
  Mountain,
  Phone,
  Play,
  Plus,
  Route,
  Search,
  Send,
  Settings,
  ShieldAlert,
  ShoppingBag,
  Tent,
  TriangleAlert,
  Wrench,
  X,
} from "lucide-react";

const ICONS = {
  menu: Menu,
  notifications: Bell,
  settings: Settings,
  bot: Bot,
  home: Home,
  building: Building2,
  mountain: Mountain,
  dashboard: LayoutDashboard,
  analytics: LineChart,
  search: Search,
  landmark: Landmark,
  "shopping-bag": ShoppingBag,
  "hard-hat": HardHat,
  "clipboard-check": ClipboardCheck,
  calculator: Calculator,
  cpu: Cpu,
  compass: Compass,
  map: Map,
  pin: MapPin,
  warning: TriangleAlert,
  check: CircleCheck,
  play: Play,
  plus: Plus,
  pdf: FileDown,
  close: X,
  activity: Activity,
  wrench: Wrench,
  send: Send,
  spinner: Loader2,
  circle: Circle,
  heart: HeartPulse,
  library: Library,
  book: BookOpen,
  phone: Phone,
  link: ExternalLink,
  tent: Tent,
  droplets: Droplets,
  route: Route,
  shield: ShieldAlert,
  layers: Layers,
  file: FileText,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  className = "",
  size = 22,
}: {
  name: IconName | string;
  className?: string;
  size?: number;
}) {
  const C = ICONS[name as IconName] ?? Circle;
  return <C className={className} size={size} strokeWidth={1.75} aria-hidden />;
}

export function Chip({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "green" | "live" | "alert";
}) {
  const tones = {
    neutral: "bg-surface-container-highest/80 text-on-surface-variant border-hairline",
    blue: "bg-secondary-container/20 text-secondary border-secondary-container/40",
    green: "bg-tertiary-container/60 text-tertiary-fixed border-tertiary/30",
    live: "bg-surface-container-lowest/80 text-tertiary-fixed border-hairline",
    alert: "bg-error/10 text-error border-error/30",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border font-mono text-xs uppercase tracking-wider ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Panel({
  children,
  className = "",
  heavy,
}: {
  children: ReactNode;
  className?: string;
  heavy?: boolean;
}) {
  return <div className={`${heavy ? "glass-heavy" : "glass-panel"} rounded-xl ${className}`}>{children}</div>;
}

export function PrimaryButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`w-full bg-secondary-container text-on-secondary-container hover:bg-accent-hover disabled:opacity-50 font-mono text-xs tracking-wide py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 min-h-11 ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`w-full bg-transparent border border-hairline hover:bg-on-surface/5 text-on-surface font-mono text-xs tracking-wide py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 min-h-11 ${className}`}
    >
      {children}
    </button>
  );
}

export function Modal({
  title,
  onClose,
  children,
  wide,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
      <button className="absolute inset-0 bg-surface-container-lowest/70" onClick={onClose} aria-label="Close overlay" />
      <div
        className={`relative glass-heavy rounded-xl w-full ${wide ? "max-w-4xl" : "max-w-lg"} max-h-[86vh] overflow-hidden animate-fade-up`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-hairline">
          <h2 className="font-display text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface p-2 min-h-11 min-w-11">
            <Icon name="close" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto custom-scroll max-h-[calc(86vh-64px)]">{children}</div>
      </div>
    </div>
  );
}
