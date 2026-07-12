const Roles = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Roles & Permissions</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Role matrix template for owner, manager, analyst, and support access scopes.</p>
      </section>
      <section className="soft-panel rounded-2xl p-6 overflow-x-auto">
        <table className="w-full min-w-[620px] text-sm">
          <thead>
            <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <th className="py-3">Permission</th>
              <th>Owner</th>
              <th>Manager</th>
              <th>Analyst</th>
              <th>Support</th>
            </tr>
          </thead>
          <tbody>
            {["Manage billing", "Invite users", "Export reports", "Delete projects"].map((permission) => (
              <tr key={permission} className="border-b border-slate-100 dark:border-slate-800">
                <td className="py-3 text-slate-700 dark:text-slate-200">{permission}</td>
                <td>Yes</td>
                <td>{permission === "Delete projects" ? "No" : "Yes"}</td>
                <td>{permission === "Export reports" ? "Yes" : "No"}</td>
                <td>No</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Roles;




