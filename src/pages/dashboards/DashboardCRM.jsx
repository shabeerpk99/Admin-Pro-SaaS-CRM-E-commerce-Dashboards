import { lazy, Suspense } from "react";
import Card from "../../components/Card";
import LoadingSkeleton from "../../components/LoadingSkeleton";

const PerformanceCharts = lazy(() => import("../../components/charts/PerformanceCharts"));

const DashboardCRM = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6 bg-[linear-gradient(120deg,#eef6ff_0%,#f8fafc_100%)] dark:bg-[linear-gradient(120deg,#0e1a34_0%,#0f172a_100%)]">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">CRM Dashboard</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Pipeline velocity and deal health</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Sales operations view focused on lead quality, conversion stages, and rep performance.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card title="Open Deals" value="248" delta="+6.8%" trend="up" tone="brand" />
        <Card title="Won This Month" value="79" delta="+4.1%" trend="up" tone="success" />
        <Card title="Average Cycle" value="23 days" delta="-2.4%" trend="up" tone="warning" />
        <Card title="Qualified Leads" value="1,204" delta="+9.6%" trend="up" tone="rose" />
      </div>

      <section className="soft-panel rounded-2xl p-6">
        <Suspense fallback={<LoadingSkeleton rows={5} />}>
          <PerformanceCharts range="90d" />
        </Suspense>
      </section>
    </div>
  );
};

export default DashboardCRM;




