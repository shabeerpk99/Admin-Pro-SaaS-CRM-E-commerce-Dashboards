import UserTable from "../../components/UserTable";

const Users = () => {
  return (
    <div className="space-y-5">
      <section className="soft-panel rounded-2xl p-5 sm:p-6 bg-[linear-gradient(120deg,#f8fafc_0%,#eef2ff_100%)] dark:bg-[linear-gradient(120deg,#0f172a_0%,#0f1f3f_100%)] stagger stagger-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">User Management</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-2 text-sm sm:text-base">
          Control permissions, monitor activity, and keep member records clean with advanced filtering.
        </p>
      </section>
      <UserTable />
    </div>
  );
};

export default Users;



