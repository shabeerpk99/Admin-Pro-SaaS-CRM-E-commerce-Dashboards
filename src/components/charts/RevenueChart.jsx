import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const chartData = [
  { month: "Jan", revenue: 18000, subscriptions: 430 },
  { month: "Feb", revenue: 22000, subscriptions: 510 },
  { month: "Mar", revenue: 26000, subscriptions: 640 },
  { month: "Apr", revenue: 29000, subscriptions: 700 },
  { month: "May", revenue: 33000, subscriptions: 810 },
  { month: "Jun", revenue: 38000, subscriptions: 920 },
  { month: "Jul", revenue: 42000, subscriptions: 980 },
  { month: "Aug", revenue: 46000, subscriptions: 1060 },
  { month: "Sep", revenue: 51000, subscriptions: 1150 },
  { month: "Oct", revenue: 57000, subscriptions: 1280 },
  { month: "Nov", revenue: 62000, subscriptions: 1360 },
  { month: "Dec", revenue: 68400, subscriptions: 1450 },
];

const RevenueChart = () => {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={240}>
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--brand)" stopOpacity={0.45} />
              <stop offset="95%" stopColor="var(--brand)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.25)" />
          <XAxis
            dataKey="month"
            stroke="rgba(148, 163, 184, 0.9)"
            tickLine={false}
            axisLine={false}
            fontSize={12}
          />
          <YAxis
            stroke="rgba(148, 163, 184, 0.9)"
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
            fontSize={12}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid rgba(148, 163, 184, 0.2)",
              background: "rgba(15, 23, 42, 0.92)",
              color: "#e2e8f0",
            }}
            formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="var(--brand)"
            strokeWidth={2.5}
            fill="url(#revenueGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;
