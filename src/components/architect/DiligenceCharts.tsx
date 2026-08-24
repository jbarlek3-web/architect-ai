import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DiligencePack } from "@/app/diligence";
import type { MacroTape } from "@/app/types";

const tooltip = {
  contentStyle: {
    background: "var(--color-surface-container)",
    border: "1px solid var(--color-hairline)",
    borderRadius: 8,
    fontSize: 12,
  },
  labelStyle: { color: "var(--color-on-surface)" },
};

export function StormChart({ pack }: { pack: DiligencePack }) {
  const data = pack.hydro.storms.map((s) => ({
    name: s.name,
    pre: Number(s.preAcFt.toFixed(2)),
    post: Number(s.postAcFt.toFixed(2)),
  }));
  return (
    <div className="h-52">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={4}>
          <CartesianGrid stroke="var(--color-hairline)" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} axisLine={false} />
          <YAxis tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} axisLine={false} />
          <Tooltip {...tooltip} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="pre" name="Pre (ac-ft)" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="post" name="Post (ac-ft)" fill="var(--color-tertiary)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EarthChart({ pack }: { pack: DiligencePack }) {
  const data = [
    { name: "Cut", cy: Math.round(pack.earthworks.cutCy) },
    { name: "Fill", cy: Math.round(pack.earthworks.fillCy) },
    { name: "Export", cy: Math.round(pack.earthworks.exportCy) },
    { name: "Import", cy: Math.round(pack.earthworks.importCy) },
    { name: "Rock", cy: Math.round(pack.earthworks.rockCy) },
  ];
  return (
    <div className="h-52">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="var(--color-hairline)" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} axisLine={false} />
          <YAxis tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} axisLine={false} />
          <Tooltip {...tooltip} />
          <Bar dataKey="cy" name="Cubic yards" fill="var(--color-secondary-container)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AbsorptionChart({ pack }: { pack: DiligencePack }) {
  return (
    <div className="h-52">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={pack.market.absorption}>
          <CartesianGrid stroke="var(--color-hairline)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} axisLine={false} />
          <YAxis tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} axisLine={false} />
          <Tooltip {...tooltip} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Line type="monotone" dataKey="project" name="Project cumulative" stroke="var(--color-tertiary)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="market" name="County attached" stroke="var(--color-secondary)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RiskBars({ pack }: { pack: DiligencePack }) {
  const data = pack.risk.rows.map((r) => ({ name: r.factor, score: r.score }));
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 88 }}>
          <CartesianGrid stroke="var(--color-hairline)" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} axisLine={false} />
          <YAxis type="category" dataKey="name" tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }} width={84} axisLine={false} />
          <Tooltip {...tooltip} />
          <Bar dataKey="score" name="Risk" fill="var(--color-secondary)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MacroChart({ macro }: { macro: MacroTape }) {
  const data =
    macro.history.length > 1
      ? macro.history.map((h) => ({
          date: h.date.slice(0, 7),
          mortgage: Number(h.value.toFixed(2)),
        }))
      : [];
  if (data.length < 2) return null;
  return (
    <div className="h-44">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="var(--color-hairline)" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: "var(--color-on-surface-variant)", fontSize: 10 }} axisLine={false} />
          <YAxis
            domain={["auto", "auto"]}
            tick={{ fill: "var(--color-on-surface-variant)", fontSize: 11 }}
            axisLine={false}
            width={36}
          />
          <Tooltip {...tooltip} />
          <Line type="monotone" dataKey="mortgage" name="30-year %" stroke="var(--color-tertiary)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
