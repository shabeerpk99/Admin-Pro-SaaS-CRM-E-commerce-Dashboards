import { lazy, Suspense } from "react";
import LoadingSkeleton from "../../components/LoadingSkeleton";

const PerformanceCharts = lazy(() => import("../../components/charts/PerformanceCharts"));

const Analytics = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Analytics Deep Dive</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Compare short-range and long-range trends with multiple chart types.</p>
      </section>

      <section className="soft-panel rounded-2xl p-6">
        <Suspense fallback={<LoadingSkeleton rows={5} />}>
          <PerformanceCharts range="30d" />
        </Suspense>
      </section>
    </div>
  );
};

export default Analytics;




