const Billing = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Billing & Invoices</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Manage subscription charges, payment methods, and downloadable invoices.</p>
      </section>

      <section className="soft-panel rounded-2xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="theme-rounded border border-slate-200 dark:border-slate-700 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Current Plan</p>
            <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Business Pro - $79/mo</p>
          </div>
          <div className="theme-rounded border border-slate-200 dark:border-slate-700 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Next Renewal</p>
            <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">June 14, 2026</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Billing;




