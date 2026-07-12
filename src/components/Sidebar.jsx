import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  {
    key: "dashboards",
    label: "Dashboards",
    icon: "grid",
    section: "Menu",
    children: [
      { to: "/", label: "SaaS" },
      { to: "/dashboard/crm", label: "CRM" },
      { to: "/dashboard/ecommerce", label: "E-commerce" },
    ],
  },
  {
    key: "workspace-ops",
    label: "Workspace Ops",
    icon: "user",
    children: [
      { to: "/users", label: "Users" },
      { to: "/teams", label: "Teams" },
      { to: "/roles", label: "Roles" },
      { to: "/integrations", label: "Integrations" },
    ],
  },
  {
    key: "workspace",
    label: "Workspace",
    icon: "task",
    section: "Workspace",
    children: [
      { to: "/kanban", label: "Task Board" },
      { to: "/calendar", label: "Calendar" },
    ],
  },
  {
    key: "pages",
    label: "Pages",
    icon: "bill",
    children: [
      { to: "/billing", label: "Billing" },
      { to: "/plans", label: "Plans & Pricing" },
      { to: "/invoice", label: "Invoice" },
      { to: "/profile", label: "User Profile" },
      { to: "/forms/layouts", label: "Form Layouts" },
      { to: "/tables/advanced", label: "Advanced Tables" },
      { to: "/reports", label: "Reports" },
      { to: "/analytics", label: "Analytics" },
      { to: "/support/help-center", label: "Help Center" },
      { to: "/error/500", label: "500 Error" },
      { to: "/auth/sign-in", label: "Sign In" },
    ],
  },
  { to: "/settings", label: "Settings", icon: "settings", section: "Support" },
];

const Icon = ({ type }) => {
  const base = "w-[18px] h-[18px]";

  if (type === "grid") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }

  if (type === "user" || type === "profile") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c1.8-3.5 4.4-5 8-5s6.2 1.5 8 5" />
      </svg>
    );
  }

  if (type === "bill") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
        <path d="M9 8h6M9 12h6" />
      </svg>
    );
  }

  if (type === "task") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 7h12M8 12h12M8 17h12" />
        <path d="M3 7h.01M3 12h.01M3 17h.01" />
      </svg>
    );
  }

  if (type === "calendar") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    );
  }

  if (type === "settings") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.7l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.7-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.7.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.7 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.7.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5h.1a1.6 1.6 0 0 0 1.7-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.7v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.5 1z" />
      </svg>
    );
  }

  return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 6h16v12H4z" />
      <path d="M4 8l8 5 8-5" />
    </svg>
  );
};

const Sidebar = ({ isOpen, onClose, isCollapsed }) => {
  const [openMenus, setOpenMenus] = useState({
    dashboards: true,
    "workspace-ops": true,
    workspace: true,
    pages: true,
  });

  const linkClass = "group flex items-center justify-between p-3 rounded-xl transition duration-200";

  const activeClass = "bg-slate-100/95 dark:bg-slate-800/90 text-slate-900 dark:text-slate-100";

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] transition-opacity md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 max-w-[85vw] overflow-y-auto p-4 text-slate-200 bg-[#061132] border-r border-slate-800 transition-all duration-300 md:translate-x-0 ${
          isCollapsed ? "lg:w-24" : "lg:w-72"
        } ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link
          to="/"
          onClick={onClose}
          className={`mb-5 flex items-center rounded-2xl border border-slate-700/70 bg-linear-to-br from-slate-800/60 to-slate-900/80 p-3 ${
            isCollapsed ? "justify-center" : "gap-3"
          }`}
          aria-label="Go to home dashboard"
        >
          <span className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-indigo-500 text-white grid place-items-center shadow-lg shadow-blue-900/30">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="6" height="16" rx="2" />
              <rect x="14" y="8" width="6" height="12" rx="2" />
              <path d="M7 12h0M17 14h0" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </span>

          {!isCollapsed ? (
            <span className="text-[34px] font-bold leading-none tracking-[-0.03em] text-white">Admin Pro</span>
          ) : null}
        </Link>

        {!isCollapsed ? <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-3 px-2"></p> : null}
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to || item.key}>
              {!isCollapsed && item.section ? (
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 px-2 pt-3 pb-1">{item.section}</p>
              ) : null}

              {item.children && !isCollapsed ? (
                <>
                  <button
                    type="button"
                    aria-expanded={!!openMenus[item.key]}
                    aria-label={`Toggle ${item.label} submenu`}
                    onClick={() => toggleMenu(item.key)}
                    className={`${linkClass} w-full hover:bg-slate-800/80 text-slate-300`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-slate-400">
                        <Icon type={item.icon} />
                      </span>
                      <span className="font-semibold">{item.label}</span>
                    </span>
                    <svg
                      className={`w-4 h-4 text-slate-500 transition-transform ${openMenus[item.key] ? "rotate-180" : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      openMenus[item.key] ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <ul className="overflow-hidden pl-10 space-y-1 pt-1">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <NavLink
                            to={child.to}
                            onClick={onClose}
                            className={({ isActive }) =>
                              `block px-3 py-2 rounded-lg text-sm transition ${
                                isActive
                                  ? "text-white bg-slate-700"
                                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70"
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <NavLink
                  to={item.to || item.children?.[0]?.to || "/"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `${linkClass} ${isActive ? activeClass : "hover:bg-slate-800/80 text-slate-300"} ${
                      isCollapsed ? "justify-center" : ""
                    }`
                  }
                >
                  {!isCollapsed ? (
                    <>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400 group-hover:text-slate-200">
                          <Icon type={item.icon} />
                        </span>
                        <p className="font-semibold">{item.label}</p>
                      </div>
                      <svg className="w-4 h-4 text-slate-500 group-hover:text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </>
                  ) : (
                    <span className="w-9 h-9 rounded-lg bg-slate-800 text-slate-300 grid place-items-center">
                      <Icon type={item.icon} />
                    </span>
                  )}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        {!isCollapsed ? (
          <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800/40 p-4">
            <p className="text-xs text-slate-300">Business Pro</p>
            <button className="mt-3 w-full rounded-lg accent-gradient text-white py-2 text-sm font-semibold">
              Upgrade Plan
            </button>
          </div>
        ) : null}
      </aside>
    </>
  );
};

export default Sidebar;