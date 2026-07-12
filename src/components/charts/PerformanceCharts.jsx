import { useEffect, useRef, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 18, leads: 42, retention: 86 },
  { month: "Feb", revenue: 22, leads: 49, retention: 88 },
  { month: "Mar", revenue: 26, leads: 58, retention: 89 },
  { month: "Apr", revenue: 29, leads: 63, retention: 90 },
  { month: "May", revenue: 33, leads: 67, retention: 91 },
  { month: "Jun", revenue: 38, leads: 74, retention: 92 },
  { month: "Jul", revenue: 42, leads: 80, retention: 92 },
  { month: "Aug", revenue: 46, leads: 85, retention: 93 },
  { month: "Sep", revenue: 51, leads: 90, retention: 93 },
  { month: "Oct", revenue: 57, leads: 98, retention: 94 },
  { month: "Nov", revenue: 62, leads: 104, retention: 95 },
  { month: "Dec", revenue: 68, leads: 112, retention: 95 },
];

const trafficMix = [
  { name: "Organic", value: 38, color: "#0ea5e9" },
  { name: "Paid", value: 27, color: "#1f4dff" },
  { name: "Referral", value: 19, color: "#14b8a6" },
  { name: "Social", value: 16, color: "#f97316" },
];

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid rgba(148, 163, 184, 0.25)",
  background: "color-mix(in srgb, var(--bg-soft) 94%, black)",
  color: "var(--text-main)",
};

const legendStyle = {
  color: "var(--text-soft)",
  fontSize: 12,
};

const ChartSlot = ({ className, ariaLabel, children }) => {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) {
      return undefined;
    }

    const updateSize = () => {
      const rect = containerRef.current.getBoundingClientRect();
      setSize({
        width: Math.max(0, Math.floor(rect.width)),
        height: Math.max(0, Math.floor(rect.height)),
      });
    };

    updateSize();
    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(containerRef.current);
    } else {
      window.addEventListener("resize", updateSize);
    }

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", updateSize);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className={className} role="img" aria-label={ariaLabel}>
      {size.width > 0 && size.height > 0 ? children(size) : <div className="h-full w-full animate-pulse rounded-xl bg-slate-200/60 dark:bg-slate-800/70" />}
    </div>
  );
};

const PerformanceCharts = ({ range = "12m" }) => {
  const visibleData = range === "30d" ? monthlyData.slice(-2) : range === "90d" ? monthlyData.slice(-4) : monthlyData;

  return (
    <div className="space-y-6">
      <ChartSlot className="h-72" ariaLabel="Area chart showing revenue growth by month">
        {({ width, height }) => (
          <AreaChart width={width} height={height} data={visibleData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradientAdvanced" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--brand)" stopOpacity={0.5} />
                <stop offset="95%" stopColor="var(--brand)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.24)" />
            <XAxis dataKey="month" stroke="rgba(148, 163, 184, 0.9)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(148, 163, 184, 0.9)" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={legendStyle} />
            <Area type="monotone" dataKey="revenue" name="Revenue (k)" stroke="var(--brand)" strokeWidth={2.5} fill="url(#revenueGradientAdvanced)" />
          </AreaChart>
        )}
      </ChartSlot>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartSlot className="h-64" ariaLabel="Bar chart of lead growth by month">
          {({ width, height }) => (
            <BarChart width={width} height={height} data={visibleData} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.24)" />
              <XAxis dataKey="month" stroke="rgba(148, 163, 184, 0.9)" tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(148, 163, 184, 0.9)" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={legendStyle} />
              <Bar dataKey="leads" name="Qualified Leads" fill="var(--brand-2)" radius={[8, 8, 0, 0]} />
            </BarChart>
          )}
        </ChartSlot>

        <ChartSlot className="h-64" ariaLabel="Line chart of retention trend">
          {({ width, height }) => (
            <LineChart width={width} height={height} data={visibleData} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.24)" />
              <XAxis dataKey="month" stroke="rgba(148, 163, 184, 0.9)" tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(148, 163, 184, 0.9)" tickLine={false} axisLine={false} domain={[80, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={legendStyle} />
              <Line type="monotone" dataKey="retention" name="Retention %" stroke="var(--brand)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          )}
        </ChartSlot>
      </div>

      <ChartSlot className="h-72" ariaLabel="Pie chart of traffic mix by channel">
        {({ width, height }) => (
          <PieChart width={width} height={height}>
            <Pie data={trafficMix} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={70} outerRadius={108}>
              {trafficMix.map((slice) => (
                <Cell key={slice.name} fill={slice.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, "Share"]} />
            <Legend wrapperStyle={legendStyle} />
          </PieChart>
        )}
      </ChartSlot>
    </div>
  );
};

export default PerformanceCharts;
