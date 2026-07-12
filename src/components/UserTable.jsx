import { useEffect, useMemo, useState } from "react";
import EmptyState from "./EmptyState";
import LoadingSkeleton from "./LoadingSkeleton";

const users = [
  { id: 1, name: "John Doe", email: "john@example.com", status: "Active", role: "Owner", team: "Product" },
  { id: 2, name: "Ali Khan", email: "ali@example.com", status: "Inactive", role: "Manager", team: "Marketing" },
  { id: 3, name: "Sara Ahmed", email: "sara@example.com", status: "Active", role: "Analyst", team: "Data" },
  { id: 4, name: "Lina Noor", email: "lina@example.com", status: "Active", role: "Support", team: "Operations" },
  { id: 5, name: "Victor Lee", email: "victor@example.com", status: "Suspended", role: "Finance", team: "Accounts" },
  { id: 6, name: "Nora Malik", email: "nora@example.com", status: "Active", role: "Manager", team: "Growth" },
  { id: 7, name: "Hasan Rauf", email: "hasan@example.com", status: "Inactive", role: "Support", team: "Success" },
  { id: 8, name: "Maya Chen", email: "maya@example.com", status: "Active", role: "Analyst", team: "Data" },
  { id: 9, name: "Omar Khan", email: "omar@example.com", status: "Suspended", role: "Finance", team: "Accounts" },
  { id: 10, name: "Ivy Patel", email: "ivy@example.com", status: "Active", role: "Owner", team: "Leadership" },
  { id: 11, name: "Rami Noor", email: "rami@example.com", status: "Inactive", role: "Engineer", team: "Product" },
  { id: 12, name: "Dina Brooks", email: "dina@example.com", status: "Active", role: "Engineer", team: "Platform" },
];

const UserTable = () => {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const pageSize = 5;

  useEffect(() => {
    const id = window.setTimeout(() => setIsLoading(false), 450);
    return () => window.clearTimeout(id);
  }, []);

  const filteredUsers = useMemo(() => {
    const term = query.trim().toLowerCase();
    const base = users.filter((user) => {
      const matchesTerm =
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.team.toLowerCase().includes(term);
      const matchesStatus = statusFilter === "All" || user.status === statusFilter;
      return matchesTerm && matchesStatus;
    });

    return base.sort((a, b) => {
      const left = String(a[sortBy]).toLowerCase();
      const right = String(b[sortBy]).toLowerCase();

      if (left < right) {
        return sortDir === "asc" ? -1 : 1;
      }
      if (left > right) {
        return sortDir === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [query, statusFilter, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageUsers = filteredUsers.slice(startIndex, startIndex + pageSize);

  const toggleSort = (key) => {
    setPage(1);
    if (sortBy === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortBy(key);
    setSortDir("asc");
  };

  const toggleUserSelection = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]));
  };

  const toggleAllPage = () => {
    const pageIds = pageUsers.map((user) => user.id);
    const allSelected = pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
      return;
    }
    setSelectedIds((prev) => [...new Set([...prev, ...pageIds])]);
  };

  return (
    <section className="soft-panel rounded-2xl p-5 sm:p-6 stagger stagger-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100">Users Directory</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage team members, roles, and account states.</p>
        </div>
        <button className="px-4 h-10 theme-rounded accent-gradient text-white text-sm font-semibold w-full sm:w-auto">
          Add User
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_auto_auto] gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name, email or team"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          className="h-11 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
        />
        <select
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value);
            setPage(1);
          }}
          className="h-11 rounded-xl border border-slate-200 dark:border-slate-700 px-3 text-sm bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
        >
          <option>All</option>
          <option>Active</option>
          <option>Inactive</option>
          <option>Suspended</option>
        </select>
        <button className="h-11 rounded-xl border border-slate-200 dark:border-slate-700 px-4 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800">
          Export CSV
        </button>
      </div>

      <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <p>{selectedIds.length} selected</p>
        <button type="button" className="accent-text font-semibold">Bulk Update</button>
      </div>

      {isLoading ? <LoadingSkeleton rows={6} /> : null}

      {!isLoading && filteredUsers.length === 0 ? (
        <EmptyState
          title="No users match current filters"
          description="Try clearing search and status filters to display team records."
          actionLabel="Reset Filters"
          onAction={() => {
            setQuery("");
            setStatusFilter("All");
            setPage(1);
          }}
        />
      ) : null}

      {!isLoading && filteredUsers.length > 0 ? <div className="overflow-x-auto">
        <table className="w-full text-left text-sm min-w-190">
          <thead className="text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="py-3 font-semibold w-10">
                <input
                  type="checkbox"
                  aria-label="Select all users on current page"
                  checked={pageUsers.length > 0 && pageUsers.every((user) => selectedIds.includes(user.id))}
                  onChange={toggleAllPage}
                  className="w-4 h-4"
                />
              </th>
              <th className="py-3 font-semibold">
                <button className="font-semibold" onClick={() => toggleSort("name")}>Name</button>
              </th>
              <th className="font-semibold">Email</th>
              <th className="font-semibold">
                <button className="font-semibold" onClick={() => toggleSort("team")}>Team</button>
              </th>
              <th className="font-semibold">
                <button className="font-semibold" onClick={() => toggleSort("role")}>Role</button>
              </th>
              <th className="font-semibold">
                <button className="font-semibold" onClick={() => toggleSort("status")}>Status</button>
              </th>
              <th className="font-semibold text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {pageUsers.map((user) => (
              <tr key={user.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition">
                <td>
                  <input
                    type="checkbox"
                    aria-label={`Select ${user.name}`}
                    checked={selectedIds.includes(user.id)}
                    onChange={() => toggleUserSelection(user.id)}
                    className="w-4 h-4"
                  />
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-500 to-cyan-400 text-white text-xs grid place-items-center font-bold">
                      {user.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">{user.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{user.email}</td>
                <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{user.team}</td>
                <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{user.role}</td>
                <td>
                  <span
                    className={`px-2.5 py-1 text-xs rounded-full font-semibold ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : user.status === "Inactive"
                          ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="text-xs font-semibold accent-text">View Profile</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> : null}

      {!isLoading && filteredUsers.length > 0 ? <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4 text-sm text-slate-500 dark:text-slate-400">
        <p>
          Showing {filteredUsers.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + pageSize, filteredUsers.length)} of {filteredUsers.length} users
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            aria-label="Previous page"
            className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700"
          >
            {"<"}
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              aria-label={`Page ${pageNumber}`}
              className={`w-8 h-8 rounded-lg border ${
                safePage === pageNumber
                  ? "border-blue-500 text-blue-600"
                  : "border-slate-200 dark:border-slate-700"
              }`}
            >
              {pageNumber}
            </button>
          ))}
          <button
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            aria-label="Next page"
            className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700"
          >
            {">"}
          </button>
        </div>
      </div> : null}
    </section>
  );
};

export default UserTable;