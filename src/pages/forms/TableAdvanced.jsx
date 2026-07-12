import UserTable from "../../components/UserTable";

const TableAdvanced = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Advanced Tables</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Sorting, filtering, pagination, loading, and empty-state patterns.</p>
      </section>
      <UserTable />
    </div>
  );
};

export default TableAdvanced;




