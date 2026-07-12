const integrations = ["Stripe", "Slack", "HubSpot", "Notion", "Salesforce", "Zapier"];

const Integrations = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Integrations</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Connect third-party services with prebuilt integration cards.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {integrations.map((name) => (
          <article key={name} className="soft-panel rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{name}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Sync data and automate recurring workflows.</p>
            <button className="mt-4 h-10 px-4 theme-rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">Connect</button>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Integrations;




