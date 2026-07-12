import { useEffect, useRef, useState } from "react";

const avatarColors = [
  "bg-violet-500",
  "bg-blue-500",
  "bg-emerald-500",
  "bg-rose-500",
  "bg-amber-500",
];

const mockNotifications = [
  { id: 1, name: "Ali", time: "5 min ago", status: "online", message: "requests permission to change Project - Nganter App" },
  { id: 2, name: "Jawad", time: "8 min ago", status: "online", message: "requests permission to change Project - Nganter App" },
  { id: 3, name: "Maria", time: "15 min ago", status: "online", message: "requests permission to change Project - Nganter App" },
  { id: 4, name: "Sana", time: "1 hr ago", status: "busy", message: "requests permission to change Project - Nganter App" },
  { id: 5, name: "Saad", time: "2 hr ago", status: "busy", message: "requests permission to change Project - Nganter App" },
];

const Navbar = ({ onMenuClick, onThemeToggle, onCustomizerOpen, theme }) => {
  const profileName = "Admin user";
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const profileRef = useRef(null);
  const notificationRef = useRef(null);
  const fileInputRef = useRef(null);

  const initials = profileName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    const onOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }

      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  useEffect(() => {
    return () => {
      if (avatarUrl) {
        URL.revokeObjectURL(avatarUrl);
      }
    };
  }, [avatarUrl]);

  const handleAvatarUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (avatarUrl) {
      URL.revokeObjectURL(avatarUrl);
    }

    setAvatarUrl(URL.createObjectURL(file));
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 dark:border-slate-800 glass-panel">
      <div className="h-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            className="w-11 h-11 sm:w-14 sm:h-12 rounded-xl border border-slate-200/70 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            aria-label="Toggle sidebar"
          >
            <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h12" />
            </svg>
          </button>

          <div className="hidden md:flex items-center h-12 min-w-75 w-[48vw] max-w-140 px-4 rounded-xl border border-slate-200/70 dark:border-slate-700 bg-white dark:bg-slate-900">
            <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="sr-only">Search commands</span>
            <input
              id="global-command-search"
              name="globalCommandSearch"
              type="text"
              placeholder="Search or type command..."
              className="ml-3 w-full text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 bg-transparent outline-none"
              aria-label="Search or type command"
              autoComplete="off"
            />

            <span className="hidden lg:grid place-items-center min-w-14 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold px-2">
              Ctrl+K
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onCustomizerOpen}
            className="hidden sm:grid w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-300 place-items-center"
            aria-label="Open theme customizer"
          >
            <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.7l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.7-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.7.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.7 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.7.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5h.1a1.6 1.6 0 0 0 1.7-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.7v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.5 1z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-300"
            aria-label="Toggle light and dark mode"
          >
            {theme === "dark" ? (
              <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
              </svg>
            )}
          </button>

          <div ref={notificationRef} className="relative">
            <button
              type="button"
              aria-label="View notifications"
              aria-haspopup="menu"
              aria-expanded={isNotificationOpen}
              onClick={() => setIsNotificationOpen((prev) => !prev)}
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border relative transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60 ${
                isNotificationOpen
                  ? "border-slate-300 dark:border-slate-500 bg-slate-50 text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-100"
                  : "border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-700 dark:hover:text-slate-100"
              }`}
            >
              <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>

            <div
              className={`absolute right-0 top-14 w-[92vw] sm:w-115 max-h-150 overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0b1834] text-slate-200 shadow-2xl shadow-slate-950/60 transition-all ${
                isNotificationOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="px-6 py-5 border-b border-slate-700/70 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white tracking-[-0.02em]">Notification</h3>
                <button
                  type="button"
                  onClick={() => setIsNotificationOpen(false)}
                  className="w-9 h-9 rounded-full border border-slate-600 text-slate-300 hover:text-white"
                  aria-label="Close notifications"
                >
                  <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>

              <ul className="max-h-107.5 overflow-y-auto px-4 py-4 space-y-3" role="menu" aria-label="Notification list">
                {mockNotifications.map((item) => (
                  <li key={item.id}>
                    <button type="button" className="w-full rounded-2xl border border-slate-700/60 bg-slate-900/20 p-4 text-left hover:bg-slate-800/40">
                      <div className="flex items-start gap-3">
                        <div className="relative shrink-0">
                          <div className={`w-12 h-12 rounded-full ${avatarColors[item.id - 1]} grid place-items-center text-white font-bold text-base`}>
                            {item.name.charAt(0).toUpperCase()}
                          </div>
                          <span className={`absolute right-0 bottom-0 w-3 h-3 rounded-full border-2 border-[#0b1834] ${item.status === "online" ? "bg-emerald-400" : "bg-rose-500"}`} />
                        </div>

                        <div>
                          <p className="text-base leading-[1.3] text-white">
                            <span className="font-bold">{item.name}</span>{" "}
                            <span className="text-slate-300">{item.message}</span>
                          </p>
                          <p className="mt-2 text-xs text-slate-400">Project - {item.time}</p>
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="px-4 pb-4">
                <button type="button" className="w-full h-14 rounded-2xl border border-slate-600/80 text-base font-semibold text-slate-300 hover:text-white hover:border-slate-500">
                  View All Notification
                </button>
              </div>
            </div>
          </div>

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-expanded={isProfileOpen}
              aria-haspopup="menu"
              aria-label="Open profile menu"
              className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-slate-200 dark:border-slate-700"
            >
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-cyan-400 text-white grid place-items-center font-bold overflow-hidden">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  initials
                )}
              </div>
              <div className="hidden sm:block leading-tight text-left">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Admin</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Owner</p>
              </div>
              <svg className={`w-4 h-4 text-slate-500 transition-transform ${isProfileOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div
              className={`absolute right-0 top-14 w-70 sm:w-[320px] theme-rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-xl transition-all ${
                isProfileOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl accent-gradient text-white grid place-items-center overflow-hidden font-semibold">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{profileName}</p>
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="text-xs accent-text font-semibold">
                    Upload avatar
                  </button>
                  <input
                    id="profile-avatar-upload"
                    name="profileAvatarUpload"
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </div>
              </div>

              <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Admin@user.com</p>

              <div className="space-y-1 text-slate-700 dark:text-slate-200">
                <button type="button" className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <svg className="w-5 h-5 text-slate-500 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Edit profile
                </button>
                <button type="button" className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <svg className="w-5 h-5 text-slate-500 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Account settings
                </button>
                <button type="button" className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <svg className="w-5 h-5 text-slate-500 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <path d="M12 17h.01" />
                  </svg>
                  Support
                </button>
              </div>

              <div className="h-px bg-slate-200 dark:bg-slate-700 my-3" />
              <button type="button" className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200">
                <svg className="w-5 h-5 text-slate-500 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;