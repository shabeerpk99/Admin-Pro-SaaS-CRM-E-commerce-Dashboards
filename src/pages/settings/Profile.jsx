const Profile = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-6">
      <section className="soft-panel theme-rounded p-6 stagger stagger-1">
        <div className="w-20 h-20 rounded-2xl accent-gradient text-white grid place-items-center font-bold text-2xl mb-4">AD</div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Admin User</h2>
        <p className="text-slate-500 dark:text-slate-400">Product Owner</p>
        <div className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>Email: admin@aether.com</p>
          <p>Location: Dubai, UAE</p>
          <p>Plan: Business Pro</p>
        </div>
      </section>

      <section className="soft-panel theme-rounded p-6 stagger stagger-2">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">Recent Workspaces</h3>
        <div className="space-y-3">
          {["SaaS Growth Dashboard", "Team Operations Board", "Finance Snapshot"].map((workspace) => (
            <div key={workspace} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-100">{workspace}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Updated 2 hours ago</p>
              </div>
              <button className="text-sm font-semibold accent-text">Open</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Profile;




