import { lazy, Suspense, useState } from "react";
import Card from "../../components/Card";
import LoadingSkeleton from "../../components/LoadingSkeleton";

const PerformanceCharts = lazy(() => import("../../components/charts/PerformanceCharts"));

const Dashboard = () => {
  const [range, setRange] = useState("12m");

  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-5 sm:p-6 bg-[linear-gradient(120deg,#eef2ff_0%,#f0f9ff_55%,#f8fafc_100%)] dark:bg-[linear-gradient(120deg,#0f1c38_0%,#0b2130_55%,#0f172a_100%)] stagger stagger-1">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2">Performance Snapshot</p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Revenue is accelerating this quarter</h1>
            <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
              You are tracking above forecast with a 14.2% increase in paid subscriptions and lower churn from enterprise accounts.
            </p>
          </div>
          <button className="h-11 px-5 theme-rounded accent-gradient text-white text-sm font-semibold w-full sm:w-auto">
            Download Report
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stagger stagger-1">
          <Card title="Total Users" value="18,245" delta="+8.1%" trend="up" tone="brand" />
        </div>
        <div className="stagger stagger-2">
          <Card title="MRR" value="$84,400" delta="+12.4%" trend="up" tone="success" />
        </div>
        <div className="stagger stagger-3">
          <Card title="Orders" value="3,210" delta="-1.8%" trend="down" tone="warning" />
        </div>
        <div className="stagger stagger-4">
          <Card title="Conversion" value="4.8%" delta="+2.2%" trend="up" tone="rose" />
        </div>
      </div>

      <section className="grid grid-cols-1 2xl:grid-cols-[1.7fr_1fr] gap-6">
        <div className="soft-panel rounded-2xl p-5 sm:p-6 stagger stagger-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">Analytics Overview</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Area, bar, line, and pie charts with dark-mode consistency</p>
            </div>
            <label className="text-sm text-slate-600 dark:text-slate-300" htmlFor="dateRangeSelect">
              <span className="sr-only">Select date range</span>
              <select
                id="dateRangeSelect"
                value={range}
                onChange={(event) => setRange(event.target.value)}
                className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3"
                aria-label="Date range"
              >
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="12m">Last 12 months</option>
              </select>
            </label>
          </div>

          <Suspense fallback={<LoadingSkeleton rows={5} />}>
            <PerformanceCharts range={range} />
          </Suspense>
        </div>

        <div className="soft-panel rounded-2xl p-5 sm:p-6 stagger stagger-3">
          <h3 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Recent Activity</h3>

          <ul className="space-y-4 text-sm">
            {["Enterprise client upgraded to yearly plan", "Invoice #8491 paid", "User Lina invited 3 team members", "API usage threshold reached 82%"].map(
              (item, i) => (
                <li key={item} className="flex gap-3 items-start">
                  <span
                    className={`mt-1 w-2.5 h-2.5 rounded-full ${
                      i % 2 === 0 ? "bg-emerald-500" : "bg-blue-500"
                    }`}
                  />
                  <span className="text-slate-600 dark:text-slate-300">{item}</span>
                </li>
              )
            )}
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="soft-panel rounded-2xl p-5 stagger stagger-2">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Churn Risk</p>
          <h4 className="text-3xl font-bold mt-2 text-slate-900 dark:text-slate-100">2.1%</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Down from 3.2% in the previous month.</p>
        </div>
        <div className="soft-panel rounded-2xl p-5 stagger stagger-3">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">NPS Score</p>
          <h4 className="text-3xl font-bold mt-2 text-slate-900 dark:text-slate-100">64</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Strong retention signal from power users.</p>
        </div>
        <div className="soft-panel rounded-2xl p-5 stagger stagger-4">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Uptime</p>
          <h4 className="text-3xl font-bold mt-2 text-slate-900 dark:text-slate-100">99.98%</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Stable infrastructure over last 30 days.</p>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;



