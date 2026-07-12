const plans = [
  { name: "Starter", price: "$19", users: "5 users", projects: "10 projects" },
  { name: "Business", price: "$79", users: "25 users", projects: "Unlimited" },
  { name: "Enterprise", price: "Custom", users: "Unlimited", projects: "Unlimited" },
];

const Plans = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Plans & Pricing</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Ready-made pricing page for SaaS buyer demos.</p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <article key={plan.name} className="soft-panel rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{plan.name}</h2>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">{plan.price}</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{plan.users}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{plan.projects}</p>
            <button className="mt-5 h-10 w-full theme-rounded accent-gradient text-white text-sm font-semibold">Choose Plan</button>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Plans;




