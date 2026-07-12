import { lazy, Suspense } from "react";
import LoadingSkeleton from "../../components/LoadingSkeleton";

const PerformanceCharts = lazy(() => import("../../components/charts/PerformanceCharts"));

const Reports = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Reports Center</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Export-ready analytics for weekly and monthly stakeholder updates.</p>
          </div>
          <button className="h-10 px-4 theme-rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">Export PDF</button>
        </div>
      </section>

      <section className="soft-panel rounded-2xl p-6">
        <Suspense fallback={<LoadingSkeleton rows={5} />}>
          <PerformanceCharts range="12m" />
        </Suspense>
      </section>
    </div>
  );
};

export default Reports;




