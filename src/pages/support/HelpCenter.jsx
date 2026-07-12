const HelpCenter = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Help Center</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Support page template with common topics and response SLAs.</p>
      </section>

      <section className="soft-panel rounded-2xl p-6 space-y-4">
        {["Getting started", "Team permissions", "Billing questions", "Troubleshooting"].map((topic) => (
          <article key={topic} className="theme-rounded border border-slate-200 dark:border-slate-700 p-4">
            <h2 className="font-semibold text-slate-900 dark:text-slate-100">{topic}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Average first response: under 12 business hours.</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default HelpCenter;




