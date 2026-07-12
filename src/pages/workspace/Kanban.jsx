const columns = [
  {
    title: "Backlog",
    cards: ["Improve onboarding flow", "Design invoice export", "Audit chart legends"],
  },
  {
    title: "In Progress",
    cards: ["Build role permissions panel", "Refactor settings form groups"],
  },
  {
    title: "Review",
    cards: ["QA responsive nav", "Validate dark mode tokens"],
  },
  {
    title: "Done",
    cards: ["Release v1.2.0", "Code split routes"],
  },
];

const Kanban = () => {
  return (
    <div className="space-y-5">
      <section className="soft-panel theme-rounded p-5 sm:p-6 stagger stagger-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Kanban Workflow</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Use this page as a ready template for product planning and sprint tracking.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4">
        {columns.map((column, index) => (
          <article key={column.title} className={`soft-panel theme-rounded p-4 stagger stagger-${Math.min(index + 1, 4)}`}>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">{column.title}</h3>
            <div className="space-y-3">
              {column.cards.map((card) => (
                <div key={card} className="theme-rounded border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 p-3">
                  <p className="text-sm text-slate-700 dark:text-slate-200">{card}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Kanban;




