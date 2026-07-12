import { lazy, Suspense } from "react";
import Card from "../../components/Card";
import LoadingSkeleton from "../../components/LoadingSkeleton";

const PerformanceCharts = lazy(() => import("../../components/charts/PerformanceCharts"));

const DashboardEcommerce = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6 bg-[linear-gradient(120deg,#fff7ed_0%,#fef3c7_100%)] dark:bg-[linear-gradient(120deg,#2a1607_0%,#1f2937_100%)]">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">E-commerce Dashboard</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Orders, conversion, and merchandising</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Store operations command view for revenue mix, checkout success, and traffic channels.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card title="Revenue" value="$128,420" delta="+11.2%" trend="up" tone="brand" />
        <Card title="Orders" value="3,982" delta="+8.7%" trend="up" tone="success" />
        <Card title="AOV" value="$32.24" delta="+1.5%" trend="up" tone="warning" />
        <Card title="Cart Abandon" value="19.3%" delta="-0.9%" trend="up" tone="rose" />
      </div>

      <section className="soft-panel rounded-2xl p-6">
        <Suspense fallback={<LoadingSkeleton rows={5} />}>
          <PerformanceCharts range="12m" />
        </Suspense>
      </section>
    </div>
  );
};

export default DashboardEcommerce;




