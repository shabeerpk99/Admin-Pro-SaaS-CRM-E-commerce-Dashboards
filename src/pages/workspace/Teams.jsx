const Teams = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Teams</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Department-level organization page with ownership and permissions snapshots.</p>
      </section>
      <section className="soft-panel rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          ["Product", "14 members"],
          ["Engineering", "23 members"],
          ["Support", "8 members"],
        ].map(([name, count]) => (
          <div key={name} className="theme-rounded border border-slate-200 dark:border-slate-700 p-4">
            <h2 className="font-semibold text-slate-900 dark:text-slate-100">{name}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">{count}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Teams;




